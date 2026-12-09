import { composeStories } from '@storybook/react';
import { describe, expect, test } from 'vitest';
import { render } from 'vitest-browser-react';
import { commands, page, server } from 'vitest/browser';

// @ts-expect-error preview is js not ts
import * as projectAnnotations from '../.storybook/preview.jsx';

import type { JSX } from 'react';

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
    parameters?: { visual?: { width?: number } };
};

// Import all stories
const stories = import.meta.glob<never>('./**/*.stories.{js,jsx,ts,tsx}', { eager: true });

// The unstable stories that the visual tests skip, each with its issue: step 4 of https://github.com/Jahia/moonstone/issues/1712
const ignore = new Map<string, `https://github.com/Jahia/moonstone/issues/${number}`>([
]);

// The size of the tester iframe, which a wide or tall story changes for its screenshot
const { width, height } = server.config.browser.viewport;

// The page stays larger than the iframe while the iframe changes size, so it is never scaled
const resize = async (newWidth: number, newHeight: number) => {
    await commands.setPageSize(Math.max(newWidth, window.innerWidth), Math.max(newHeight, window.innerHeight));
    await page.viewport(newWidth, newHeight);
    await commands.setPageSize(newWidth, newHeight);
};

/**
 * Registers one visual test per story: move the mouse out of the story, render it, run its
 * `play` interaction if it has one, then compare a screenshot. Shared by visual.spec.tsx and
 * visual-legacy.spec.tsx so the two suites cannot drift apart.
 */
export const runVisualStoriesSuite = () => {
    describe.for(Object.entries(stories))('%s', ([file, imports]) => {
        test.for(Object.entries<ComposedStory>(composeStories(imports, projectAnnotations)))('%s', async ([name, Story], { skip, signal }) => {
            skip(ignore.has(`${file}-${name}`), 'unstable story, in the ignore set');
            skip(!Story.tags.includes('test-visual'), 'the story has the !test-visual tag');
            // The iframe takes the width of the story, and its default height: a test that timed
            // out left the page and the iframe large
            const storyWidth = Story.parameters?.visual?.width ?? width;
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
            try {
                await expect
                    .element(page.elementLocator(screenshotTarget))
                    .toMatchScreenshot(`${file}-${name}`, { timeout: 2000 });
            } finally {
                // A test that timed out leaves the restore to the next test, which may already run
                if ((window.innerWidth !== width || window.innerHeight !== height) && !signal.aborted) {
                    await resize(width, height);
                }
            }
        });
    });
};
