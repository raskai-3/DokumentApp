import { Folders as initialFolders } from "../testData/Folders"
import Folder  from "./FolderComponent"
import { useState } from "react";
import type { Folder as FolderType } from "../types/folder"
import type { Document } from "../types/doc";
import { useDocument } from "../hooks/useDocument";
import { FaFolderPlus } from "react-icons/fa";
import FolderConfig from "./FolderConfig";

export default function Sidebar() {
    const [folders, setFolders] = useState<FolderType[]>(initialFolders);
    const [configFolder, setConfigFolder] = useState<FolderType | null>(null);
    const {setDoc} = useDocument()

    const handleDropDoc = (targetFolderId: string, docId: string, sourceFolderId: string) => {
        setFolders(prevFolders => {

            if (sourceFolderId === targetFolderId) {
                return prevFolders;
            }
            
            const updatedFolders = prevFolders.map(folder => {
                if (folder.id.toString() === sourceFolderId) {
                    return {
                        ...folder,
                        docs: folder.docs?.filter(doc => doc.id.toString() !== docId)
                    }
                }
                return folder;
            })

            const docToMove = prevFolders.find(folder => folder.id.toString() === sourceFolderId)?.docs?.find(doc => doc.id.toString() === docId);

            return updatedFolders.map(folder => {
                if (folder.id.toString() === targetFolderId && docToMove) {
                    return {
                        ...folder,
                        docs: folder.docs ? [...folder.docs, docToMove] : [docToMove]
                    }
                }
                return folder;
            })
        })
    }

    const handleAddDoc = (folderId: string, newDoc: Document) => {
        setFolders(prevFolders => 
            prevFolders.map(folder => 
                folder.id.toString() === folderId 
                ? { ...folder, docs: folder.docs ? [...folder.docs, newDoc] : [newDoc] } 
                : folder 
            ) 
        );
        setDoc(newDoc);
    }

    const handleAddFolder = () => {
        const id = folders.length ? Math.max(...folders.map(f => f.id)) + 1 : 1;
        const newFolder: FolderType = {
            id: id,
            name: "Ny mapp" + (id),
            color: "#ffffff",
            docs: [],
            createdAt: new Date(),
            updatedAt: new Date()
        }

        setFolders(prevFolders => [...prevFolders, newFolder]);
    }

    const handleFolderConfig = (folder: FolderType) => {
        setConfigFolder(folder);
    };

    const saveFolderConfig = (color: string, name: string) => {
        if (!configFolder) return;
        setFolders(prevFolders => 
            prevFolders.map(folder => 
                folder.id === configFolder.id 
                ? { ...folder, color: color, name: name, updatedAt: new Date() } 
                : folder 
            ) 
        );
        setConfigFolder(null);
    }
      
    
    return (
        <aside className="flex flex-col bg-slate-800 h-full transition-all p-2 gap-1 relative">
            {folders.map(folder => {
                return (
                    <Folder folder={folder} key={folder.id} onDropDocument={handleDropDoc} onAddDocument={handleAddDoc} onConfigureFolder={handleFolderConfig}/>
                )
            })}

            <button className="absolute bottom-1 left-1/2 -translate-x-1/2 w-fit h-fit text-zinc-50 cursor-pointer" onClick={handleAddFolder}>
                <FaFolderPlus size={18} />
            </button>

            {configFolder && (
                <FolderConfig folder={configFolder} onSave={saveFolderConfig} onClose={() => setConfigFolder(null)} />
            )}
        </aside>
    )
}