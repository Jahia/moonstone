import { findTestDocument, forcePseudoStates } from './forcePseudoStates';

describe('forcePseudoStates', () => {
    it('names the document of the test when the DevTools DOM does not have it', () => {
        expect(() => findTestDocument({ nodeId: 1 })).toThrow('parameters.pseudo: the document of the test is not in the DevTools DOM');
    });

    it('names a state that it does not support', async () => {
        await expect(forcePseudoStates({ focus: 'body' })).rejects.toThrow('parameters.pseudo: "focus" is not supported, use hover, active, focusVisible');
    });

    it('names a state declared for the whole story, with no selector', async () => {
        await expect(forcePseudoStates({ hover: true as unknown as string })).rejects.toThrow('parameters.pseudo: "hover" needs a CSS selector or a list of selectors, not true');
    });

    it('names a selector that matches no element', async () => {
        await expect(forcePseudoStates({ active: '#missing' })).rejects.toThrow('parameters.pseudo: no element matches "#missing" for "active"');
    });
});
