import { useDocument } from '../hooks/useDocument';
import type { Document } from '../types/doc';

interface DocumentProps {
    document: Document;
    folderid: number;
}

export default function DocumentComponent({document, folderid}: DocumentProps) {
    const {doc, setDoc} = useDocument();
    const active = doc === document;

    const handleDragStart = (e: React.DragEvent<HTMLDivElement>) => {
        e.dataTransfer.setData('application/document-id', document.id.toString());
        e.dataTransfer.setData('application/source-folder-id', folderid.toString());
    }

    return (
        <div draggable onDragStart={handleDragStart} className={`cursor-pointer text-nowrap text-zinc-50 p-1 leading-none rounded ${active ? "bg-slate-700" : "bg-transparent"}`} onClick={() => setDoc(document)}>
            {document.title}
        </div>
    )
}