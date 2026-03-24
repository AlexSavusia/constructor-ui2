import {
    createEditorContext,
    type CreateEditorContextOptions,
    EditorContext,
    type EditorContextType
} from "./context.ts";
import {type PropsWithChildren, useRef} from "react";

export default function EditorProvider({children, ...opts}: PropsWithChildren<CreateEditorContextOptions>) {
    const storeRef = useRef<EditorContextType>(null)

    // eslint-disable-next-line react-hooks/refs
    if(storeRef.current) {
        // eslint-disable-next-line react-hooks/refs
        storeRef.current = createEditorContext(opts);
    }
    return <EditorContext.Provider value={storeRef.current}>
        {children}
    </EditorContext.Provider>;
}