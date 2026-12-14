import { composeStories } from '@storybook/react';
import { describe, expect, test } from 'vitest';
import { render } from 'vitest-browser-react';
import { commands, page, server } from 'vitest/browser';

// @ts-expect-error preview is js not ts
import * as projectAnnotations from '../.storybook/preview.jsx';
import { forcePseudoStates } from './forcePseudoStates';

import type { JSX } from 'react';
import type { PseudoTypes } from 'storybook-addon-pseudo-states';

declare module 'vitest/browser' {
    // oxlint-disable-next-line typescript/consistent-type-definitions -- declaration merging needs an interface
    interface BrowserCommands {
        // Defined in the visual project of vite.config.mjs
        moveMouseOutOfStory: () => Promise<void>;
        setPageSize: (width: number, height: number) => Promise<void>;
    }
}

// A composed story is a render function; Storybook attaches its `play` interaction (if any) to it.
// `parameters.visual.width` widens the tester iframe for its screenshot, as for the icons.
type ComposedStory = (() => JSX.Element) & {
    tags: string[];
    play?: (context: { canvasElement: HTMLElement }) => Promise<void>;
    parameters: PseudoTypes['parameters'] & { visual?: { width?: number } };
};

// Import all stories
const stories = import.meta.glob<never>('./**/*.stories.{js,jsx,ts,tsx}', { eager: true });

// The unstable stories that the visual tests skip, each with its issue: step 4 of https://github.com/Jahia/moonstone/issues/1712
const ignore = new Map<string, `https://github.com/Jahia/moonstone/issues/${number}`>([
    ['./components/Fieldset/Fieldset.stories.tsx-MultipleFields', 'https://github.com/Jahia/moonstone/issues/1763'],
    ['./components/Dropdown/CustomDropdown/CustomDropdown.stories.tsx-MultipleChoices', 'https://github.com/Jahia/moonstone/issues/1755'],
    ['./components/Dropdown/CustomDropdown/CustomDropdown.stories.tsx-SortingDropdown', 'https://github.com/Jahia/moonstone/issues/1755'],
    ['./components/Dropdown/CustomDropdown/CustomDropdown.stories.tsx-WithButtons', 'https://github.com/Jahia/moonstone/issues/1755'],
    ['./components/Textarea/Textarea.stories.tsx-Default', 'https://github.com/Jahia/moonstone/issues/1773'],
]);

// The size of the tester iframe, which a wide or tall story changes for its screenshot
const { width, height } = server.config.browser.viewport;

// The orchestrator computes the scale of the iframe when page.viewport runs, so the page takes its size first
const resize = async (newWidth: number, newHeight: number) => {
    await commands.setPageSize(newWidth, newHeight);
    await page.viewport(newWidth, newHeight);
};

// An element that draws nothing itself, such as a transparent overlay that catches the clicks, can
// stick out of the tester iframe without cutting anything: its children are checked on their own.
const isPainted = (element: Element) => {
    if (['img', 'svg', 'canvas', 'video', 'input', 'textarea', 'select'].includes(element.tagName.toLowerCase())) {
        return true;
    }

    if (Array.from(element.childNodes).some(node => node.nodeType === Node.TEXT_NODE && node.textContent?.trim())) {
        return true;
    }

    const style = getComputedStyle(element);
    const isTransparent = (color: string) => color === 'transparent' || /rgba\(.*,\s*0\)$/.test(color);
    return !isTransparent(style.backgroundColor)
        || style.backgroundImage !== 'none'
        || style.boxShadow !== 'none'
        || ['Top', 'Right', 'Bottom', 'Left'].some(side => style[`border${side}Style` as 'borderTopStyle'] !== 'none'
            && Number.parseFloat(style[`border${side}Width` as 'borderTopWidth']) > 0);
};

/**
 * Registers one visual test per story: move the mouse out of the story, render it, run its
 * `play` interaction if it has one, force the states of its `parameters.pseudo`, then compare a
 * screenshot. Shared by visual.spec.tsx and visual-legacy.spec.tsx so the two suites cannot
 * drift apart.
 */
export const runVisualStoriesSuite = () => {
    describe.for(Object.entries(stories))('%s', ([file, imports]) => {
        test.for(Object.entries<ComposedStory>(composeStories(imports, projectAnnotations)))('%s', async ([name, Story], { skip }) => {
            skip(ignore.has(`${file}-${name}`), 'unstable story, in the ignore set');
            skip(!Story.tags.includes('test-visual'), 'the story has the !test-visual tag');
            // The iframe takes the width of the story, and its default height: the test before may
            // have left the page and the iframe large
            const storyWidth = Story.parameters.visual?.width ?? width;
            if (window.innerWidth !== storyWidth || window.innerHeight !== height) {
                await resize(storyWidth, height);
            }

            // On Linux, Chromium hovers the element under a mouse that never moved, at the top-left
            // corner of the story. Move the mouse out before the render, so a `play` function can
            // still hover an element on purpose.
            await commands.moveMouseOutOfStory();
            const { container } = await render(<Story/>, {});
            // toMatchScreenshot finds its target through a CSS path, such as "html > body > div".
            // A portal, such as the portal of a tooltip, can add a second div to the body. Then this
            // path finds two elements, and the screenshot fails. The id makes the path unique.
            container.id = 'visual-story';
            if (Story.play) {
                await Story.play({ canvasElement: container });
            }

            // Overlays (menus, calendars) render outside the container's bounding box, so any
            // story with a play function is screenshotted full-page instead of container-only.
            // A story that renders only an overlay, such as an open menu, leaves the container with
            // no height. An element with no height gives no screenshot, so that story is
            // screenshotted full-page too.
            const screenshotTarget = Story.play || container.offsetHeight === 0 ? document.body : container;
            const clearPseudoStates = Story.parameters.pseudo && await forcePseudoStates(Story.parameters.pseudo);
            // The tester iframe paints only what it shows, so a story taller than the iframe gets a
            // blank bottom: make the page, then the iframe, as tall as the story for its screenshot.
            const storyHeight = Math.ceil(screenshotTarget.getBoundingClientRect().bottom);
            if (storyHeight > height) {
                await resize(storyWidth, storyHeight);
            }

            // Give expect.element a locator, not an element. With an element, expect.element runs a
            // failed toMatchScreenshot again until the test times out. Then the error shows only
            // "Test timed out". With a locator, toMatchScreenshot runs one time and shows its error.
            // The timeout of toMatchScreenshot is less than the testTimeout in vite.config.mjs, so an
            // unstable screenshot also shows its own error.
            await expect
                .element(page.elementLocator(screenshotTarget))
                .toMatchScreenshot(`${file}-${name}`, { timeout: 2000 });

            // The screenshot keeps only what lies inside the tester iframe: an element that sticks out on
            // the left or the right is cut, and the screenshot stays green when that part breaks. The
            // check runs after the screenshot, which waits for the end of an opening animation.
            const cutElements = Array.from(screenshotTarget.querySelectorAll('*')).filter((element) => {
                const { left, right, width: elementWidth } = element.getBoundingClientRect();
                return elementWidth > 0 && (left < -1 || right > storyWidth + 1) && isPainted(element);
            });
            expect(
                cutElements.length,
                `${cutElements.length} elements stick out of the ${storyWidth} px of the tester iframe: set parameters.visual.width`,
            ).toBe(0);
            await clearPseudoStates?.();
        });
    });
};
