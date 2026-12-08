/** Allows `data-*` attributes (e.g. `data-testid`). */
export type DataAttributes = {
    [key: `data-${string}`]: string | number | boolean | undefined;
};

/** Adds `rootAttributes`, for a component whose other props go to an inner element. */
export type RootAttributes = {
    /**
     * `data-*` attributes of the root element, beside its `data-moonstone`, such as `data-sel-role`. The other props go to the inner element.
     */
    rootAttributes?: DataAttributes;
};
