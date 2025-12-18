import { useEffect } from "react";
import type { Folder } from "../types/folder"
import { useState } from "react";

interface FolderPreviewProps {
    folder: Folder;
}

export default function FolderPreview({folder}: FolderPreviewProps) {
    const [active, setActive] =  useState(false);

    useEffect(() => {
        setTimeout(() => {
            setActive(true);
        },50);
    },[])

    return (
        <div className={`absolute top-1/2 -translate-y-1/2 left-[120%] bg-slate-700 p-1 rounded text-slate-50 h-fit interpolate text-nowrap transition-all overflow-hidden ${active ? "w-fit" : "w-0"}`}>
            {folder.name}
        </div>
    )
}