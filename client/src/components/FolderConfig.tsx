import { useState } from "react";
import type { Folder } from "../types/folder";

interface FolderConfigProps {
  folder: Folder;
  onSave: (color: string, name: string) => void;
  onClose: () => void;
}

export default function FolderConfig({ folder, onSave, onClose }: FolderConfigProps) {
  const [color, setColor] = useState(folder.color);
  const [name, setName] = useState(folder.name);

  return (
    <main className="fixed top-0 left-0 h-dvh w-dvw grid place-items-center backdrop-blur-[2px] bg-black/40 text-zinc-50 z-50">
      <div className="bg-slate-800 p-6 rounded-xl shadow-lg w-96 space-y-4">
        <h2 className="text-lg font-semibold text-zinc-100">Konfigurera mapp</h2>

        <section>
          <label className="block font-bold mb-1">Titel</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-3 py-2 rounded-md bg-slate-700 text-zinc-50 border border-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500"/>
        </section>

        <section>
          <label className="block font-bold mb-1">Färg</label>
          <div className="flex items-center gap-3">
            <div className="overflow-hidden aspect-square w-8 rounded-full grid place-content-center border border-slate-600">
              <input
                type="color"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                className="h-24 cursor-pointer"/>
            </div>
            <input
              type="text"
              value={color}
              onChange={(e) => setColor(e.target.value)}
              className="flex-1 px-3 py-2 rounded-md bg-slate-700 text-zinc-50 border border-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500"/>
          </div>
        </section>

        <div className="flex justify-end gap-2 pt-2">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-md bg-slate-700 text-zinc-200 hover:bg-slate-600 transition cursor-pointer">
            Avbryt
          </button>
          <button
            onClick={() => onSave(color, name)}
            className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 transition cursor-pointer">
            Spara
          </button>
        </div>
      </div>
    </main>
  );
}
