# The value of ColumnChooser is the visible columns in display order

ColumnChooser gives one array of the keys of the visible columns, and its order is the display order. We fixed this meaning before the user could reorder the columns, because changing what the order of an existing value means would later break products silently, with no change of type; reordering then only added a UI.
