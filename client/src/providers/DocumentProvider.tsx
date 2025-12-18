import { createContext, useState } from 'react';
import type { Document } from '../types/doc';

export const DocumentContext = createContext<{doc?: Document; setDoc: (doc: Document) => void; } | undefined>(undefined)

export function DocumentProvider({ children }: { children: React.ReactNode }) {
    const [doc, setDoc] = useState<Document>()

    return (
        <DocumentContext.Provider value={{ doc, setDoc }}>
            {children}
        </DocumentContext.Provider>
    )
}