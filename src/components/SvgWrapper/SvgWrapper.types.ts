import React from 'react';

export const svgWrapperSizes = ['small', 'default', 'big'] as const;

type SvgWrapperSize = typeof svgWrapperSizes[number];

export type SvgWrapperProps = Omit<React.ComponentPropsWithoutRef<'svg'>, 'className'> & {
    /**
     * The SVG element to render.
     */
    svg: React.ReactElement;
    /**
     * Svg size
     * @default 'default'
     */
    size?: SvgWrapperSize;
    /**
     * Additional classname
     */
    className?: string;
};
