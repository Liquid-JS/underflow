import { Plugin } from 'prosemirror-state'

/**
 * Keeps the attributes the application gives the editable text, see `EditorCore.setContentAttributes()`, on it;
 * ProseMirror removes the ones left out when they change.
 */
export function contentAttributes(attributes: { current: Record<string, string> }) {
    return new Plugin({
        props: {
            attributes: () => attributes.current
        }
    })
}
