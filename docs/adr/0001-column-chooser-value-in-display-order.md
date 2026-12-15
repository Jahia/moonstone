# The value of ColumnChooser is the visible columns in display order

ColumnChooser gives one array of the keys of the visible columns, and its order is the display order, even though the user cannot reorder the columns yet. We fix this meaning now because changing what the order of an existing value means would later break products silently, with no change of type; reordering then only adds a UI.
