// The Playwright provider gives the type of `cdp()`.
/// <reference types="@vitest/browser-playwright" />
import { cdp } from 'vitest/browser';

import type { PseudoTypes } from 'storybook-addon-pseudo-states';

// The keys of `parameters.pseudo` (the declaration of storybook-addon-pseudo-states) and the CSS
// pseudo-class that each key forces.
const pseudoClasses: Record<string, string> = {
    hover: 'hover',
    active: 'active',
    focusVisible: 'focus-visible',
};

type DomNode = {
    nodeId: number;
    documentURL?: string;
    children?: DomNode[];
    contentDocument?: DomNode;
};

const findDocument = (node: DomNode): DomNode | undefined => {
    if (node.contentDocument?.documentURL === location.href) {
        return node.contentDocument;
    }

    for (const child of [...(node.children ?? []), node.contentDocument]) {
        const found = child && findDocument(child);
        if (found) {
            return found;
        }
    }

    return undefined;
};

/**
 * Finds the document of the test in the DevTools DOM. The test runs in an iframe of the page that
 * the DevTools session sees.
 */
export const findTestDocument = (root: DomNode): DomNode => {
    const testDocument = findDocument(root);
    if (!testDocument) {
        throw new Error('parameters.pseudo: the document of the test is not in the DevTools DOM');
    }

    return testDocument;
};

/**
 * Forces the states that a story declares in `parameters.pseudo`, such as `{ hover: '[data-state="hover"]' }`,
 * with the "force element state" feature of the Chrome DevTools. A forced state applies to the
 * matched element only, not to its ancestors. Returns the function that removes the forced states.
 */
export const forcePseudoStates = async (pseudo: NonNullable<PseudoTypes['parameters']['pseudo']>) => {
    const session = cdp();
    // DevTools names an element by its node id, and its CSS domain needs the DOM domain enabled first.
    await session.send('DOM.enable');
    await session.send('CSS.enable');
    const { root } = await session.send('DOM.getDocument', {
        depth: -1,
        pierce: true,
    });
    const testDocument = findTestDocument(root);

    const forced = new Map<number, string[]>();
    for (const [state, selectors] of Object.entries(pseudo)) {
        if (!pseudoClasses[state]) {
            throw new Error(`parameters.pseudo: "${state}" is not supported, use ${Object.keys(pseudoClasses).join(', ')}`);
        }

        for (const selector of [selectors].flat()) {
            // The addon also takes `{ hover: true }` for the whole story. The visual suite needs a selector.
            if (typeof selector !== 'string') {
                throw new Error(`parameters.pseudo: "${state}" needs a CSS selector or a list of selectors, not ${String(selector)}`);
            }

            const { nodeIds } = await session.send('DOM.querySelectorAll', {
                nodeId: testDocument.nodeId,
                selector,
            });
            if (nodeIds.length === 0) {
                throw new Error(`parameters.pseudo: no element matches "${selector}" for "${state}"`);
            }

            nodeIds.forEach(nodeId => forced.set(nodeId, [...(forced.get(nodeId) ?? []), pseudoClasses[state]]));
        }
    }

    await Promise.all([...forced].map(([nodeId, forcedPseudoClasses]) =>
        session.send('CSS.forcePseudoState', {
            nodeId,
            forcedPseudoClasses,
        })));
    // Disabling the CSS domain removes the forced states. The CSS domain goes first: with the DOM
    // domain disabled first, the states stay.
    return async () => {
        await session.send('CSS.disable');
        await session.send('DOM.disable');
    };
};
