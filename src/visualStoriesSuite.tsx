import { composeStories } from '@storybook/react';
import { describe, expect, test } from 'vitest';
import { render } from 'vitest-browser-react';
import { commands, page } from 'vitest/browser';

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
    }
}

// A composed story is a render function; Storybook attaches its `play` interaction (if any) to it.
type ComposedStory = (() => JSX.Element) & {
    tags: string[];
    play?: (context: { canvasElement: HTMLElement }) => Promise<void>;
    parameters: PseudoTypes['parameters'];
};

// Import all stories
const stories = import.meta.glob<never>('./**/*.stories.{js,jsx,ts,tsx}', { eager: true });

// The unstable stories that the visual tests skip, each with its issue: step 4 of https://github.com/Jahia/moonstone/issues/1712
const ignore = new Map<string, `https://github.com/Jahia/moonstone/issues/${number}`>([
    ['./components/Fieldset/Fieldset.stories.tsx-SingleField', 'https://github.com/Jahia/moonstone/issues/1749'],
    ['./components/Dropdown/CustomDropdown/CustomDropdown.stories.tsx-MultipleChoices', 'https://github.com/Jahia/moonstone/issues/1755'],
    ['./components/Dropdown/CustomDropdown/CustomDropdown.stories.tsx-SortingDropdown', 'https://github.com/Jahia/moonstone/issues/1755'],
    ['./components/Dropdown/CustomDropdown/CustomDropdown.stories.tsx-WithButtons', 'https://github.com/Jahia/moonstone/issues/1755'],
    ['./components/Textarea/Textarea.stories.tsx-Default', 'https://github.com/Jahia/moonstone/issues/1773'],
]);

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
            // Give expect.element a locator, not an element. With an element, expect.element runs a
            // failed toMatchScreenshot again until the test times out. Then the error shows only
            // "Test timed out". With a locator, toMatchScreenshot runs one time and shows its error.
            // The timeout of toMatchScreenshot is less than the testTimeout in vite.config.mjs, so an
            // unstable screenshot also shows its own error.
            await expect
                .element(page.elementLocator(screenshotTarget))
                .toMatchScreenshot(`${file}-${name}`, { timeout: 2000 });
            await clearPseudoStates?.();
        });
    });
};
