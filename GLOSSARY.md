# Moonstone

The React design system of Jahia: the components that the Jahia products share, so that they look and behave the same.

## Boundaries

**Business rule**:
A rule that belongs to a product, such as which filters exist, what a value means, or what Clear all resets.
_Avoid_: Logic, business logic

## Collections

**Collection bar**:
The optional row above a set of items that lays out its blocks, the same way in every product.
_Avoid_: Filter bar, toolbar

**Block**:
A control placed in the bar above a set of items, such as the filters, a search field or the column choice.
_Avoid_: Part, section, feature

**Search**:
Free text that the user types to find items.
_Avoid_: Text filter

**Filter**:
A named criterion with a value, shown by a filter chip.
_Avoid_: Advanced search

**Filter chip**:
The button of one filter, which shows its name and, once set, its value. It opens the popup of the filter, or turns a toggle filter on and off.
_Avoid_: Chip (a static label in Moonstone)

**Addable filter**:
A filter whose chip shows only once the user adds it with Add filter.
_Avoid_: Hidden filter, filter not displayed by default

**Toggle filter**:
A filter that is on or off, with no popup and no text for its value.
_Avoid_: Boolean filter, switch

**Filter factory**:
A function that returns a common filter ready to use, such as a list of options, a text or a toggle filter.
_Avoid_: Typed filter, filter component

**Popup**:
The non-modal dialog that a filter chip opens, below the chip.
_Avoid_: Selector, menu, popover

**Content**:
What the product puts in a popup to edit the value of a filter, such as an input or a list of checkboxes.
_Avoid_: Selector
