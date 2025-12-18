import type { Folder } from "../types/folder"
import { useState } from "react";
import DocumentComponent from "./DocumentComponent";
import { FaRegFolder, FaRegFolderOpen } from "react-icons/fa";
import { HiDocumentAdd } from "react-icons/hi";
import { IoIosSettings } from "react-icons/io";
import FolderPreview from "./FolderPreview";
import type { Document } from "../types/doc";


interface FolderProps {
    folder: Folder;
    onDropDocument?: (targetFolderId: string, docId: string, sourceFolderId: string) => void;
    onAddDocument?: (folderId: string, newDoc: Document) => void;
    onConfigureFolder?: (folder: Folder) => void;
}

export default function Folder({folder, onDropDocument, onAddDocument, onConfigureFolder}: FolderProps) {
    const [expanded, setExpanded] =  useState(false);
    const Icon = expanded ? FaRegFolderOpen : FaRegFolder;
    const [hovered, setHovered] = useState(false);

    const handleDragOver = (e: React.DragEvent<HTMLButtonElement>) => {
        e.preventDefault();
    }

    const handleDrop = (e: React.DragEvent<HTMLButtonElement>) => {
        e.preventDefault();
        const docId = e.dataTransfer.getData('application/document-id');
        const sourceFolderId = e.dataTransfer.getData("application/source-folder-id"); 
        if (docId && sourceFolderId && onDropDocument) { onDropDocument(folder.id.toString(), docId, sourceFolderId); }
    }

    const newDoc = () => {
        const id = Date.now();
        const indexNum = folder.docs ? folder.docs.length + 1 : 1;
        const newDoc: Document = {
            id: id,
            title: "Nytt dokument" + (indexNum),
            pages: [
                {
                    content: ""
                }
            ]
        }
        if (onAddDocument) {
            onAddDocument(folder.id.toString(), newDoc);
        }
    }

    const configureFolder = () => {
        if (onConfigureFolder) {
            onConfigureFolder(folder);
        }
    }

    return ( 
        <>
            <button className="relative cursor-pointer p-1 w-fit rounded hover:bg-slate-700 text-zinc-50" onClick={() => setExpanded(!expanded)}
            onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} onDragOver={handleDragOver} onDrop={handleDrop}>
                <Icon size={28} />

                <div className={`absolute top-1.5 border-2 right-0 aspect-square w-2 rounded-full ${hovered ? "border-slate-700" : "border-slate-800" }`} style={{background: `${folder.color}`}}></div>

                {hovered && (
                    <FolderPreview folder={folder} />
                )}
            </button>
            {expanded && (
                <>
                {folder.docs?.map(doc => (
                    <DocumentComponent document={doc} key={doc.id} folderid={folder.id}/>
                ))}
                <button className="flex gap-1 text-zinc-50/40 items-center text-sm cursor-pointer" onClick={() => (newDoc())}>
                    <HiDocumentAdd />
                    <span>Skapa</span>
                </button>
                <button className="flex gap-1 text-zinc-50/40 items-center text-sm cursor-pointer" onClick={() => (configureFolder())}>
                    <IoIosSettings />
                    <span>Konfigurera</span>
                </button>
                </>
            )}
        </>
    )
}