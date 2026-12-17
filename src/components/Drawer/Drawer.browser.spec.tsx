import {render, screen, cleanup} from '@testing-library/react';
import {afterEach, describe, expect, it} from 'vitest';
import {Drawer} from './index';

describe('Drawer animation', () => {
    const drawer = (isOpen: boolean) => <Drawer isOpen={isOpen} aria-label="Side panel"><p>Drawer content</p></Drawer>;
    const animationNames = () => (screen.getByRole('complementary', {name: 'Side panel'}).getAnimations() as CSSAnimation[]).map(a => a.animationName);

    afterEach(() => {
        cleanup();
    });

    it('should not slide in when it is rendered open', () => {
        render(drawer(true));
        expect(animationNames()).toEqual([]);
    });

    it('should not slide in when it renders again while it stays open', () => {
        const {rerender} = render(drawer(true));
        rerender(drawer(true));
        expect(animationNames()).toEqual([]);
    });

    it('should slide in when it opens', () => {
        const {rerender} = render(drawer(false));
        rerender(drawer(true));
        expect(animationNames()).toEqual([expect.stringContaining('slide-in')]);
    });

    it('should slide out, then in again, once it was rendered open', () => {
        const {rerender} = render(drawer(true));
        rerender(drawer(false));
        expect(animationNames()).toEqual([expect.stringContaining('slide-out')]);
        rerender(drawer(true));
        expect(animationNames()).toEqual([expect.stringContaining('slide-in')]);
    });
});
