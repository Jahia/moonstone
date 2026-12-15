# Moonstone

The React design system of Jahia: the components that the Jahia products share, so that they look and behave the same.

## Boundaries

**Business rule**:
A rule that belongs to a product, such as which filters exist, what a value means, or what Clear all resets.
_Avoid_: Logic, business logic

## Collections

**Filter bar**:
The optional row above a set of items that lays out its blocks, the same way in every product.
_Avoid_: Collection bar, toolbar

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
The button of one filter, which shows its name and, once set, its value, and opens its popup.
_Avoid_: Chip (a static label in Moonstone)

**Addable filter**:
A filter whose chip shows only once the user adds it with Add filter.
_Avoid_: Hidden filter, filter not displayed by default

**Popup**:
The non-modal dialog that a filter chip opens, below the chip.
_Avoid_: Selector, menu, popover

**Content**:
What the product puts in a popup to edit the value of a filter, such as an input or a list of checkboxes.
_Avoid_: Selector
