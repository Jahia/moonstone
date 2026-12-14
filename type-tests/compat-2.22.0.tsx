// Usages that compile against 2.22.0 under `tsc --strict`; a minor release keeps them compiling
import { Accordion, AccordionItem, ButtonToggle, TreeView } from '@jahia/moonstone';

import type React from 'react';

declare const isPressed: boolean;
declare const setIsPressed: (isPressed: boolean) => void;
declare const setOpenedItem: (id: string) => void;

const data = [{
    id: 'home',
    label: 'Home',
}];
const treeViewProps: React.ComponentProps<typeof TreeView> = {
    'aria-label': 'Pages',
    data,
};

export const usages = (
    <>
        <ButtonToggle isPressed={isPressed} onChange={(_event, pressed) => setIsPressed(pressed)}/>
        <TreeView aria-label="Pages" data={data} id="pages-tree"/>
        <TreeView {...treeViewProps}/>
        <Accordion openedItem={null} onSetOpenedItem={setOpenedItem}>
            <AccordionItem id="pages" label="Pages">content</AccordionItem>
        </Accordion>
    </>
);
