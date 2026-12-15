# Filters takes its filters as a list and coordinates them

Moonstone owns the interaction of the filters (one open popup, the chips that show, the focus), the product owns every business rule through props and callbacks. A first version made each chip a component registered in a context: the bar then knew the filters one render late, which took a long focus effect and two animation frames, so we chose a list; another kind of filter is a new block beside Filters, never a new type of item.
