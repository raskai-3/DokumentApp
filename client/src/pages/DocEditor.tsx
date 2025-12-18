import type { Document } from "../types/doc"

interface DocPreviewProps {
    document: Document
}

export default function DocPreview({document}: DocPreviewProps) {
    return (
        <section className="grid place-items-center w-full h-full">
            <h1>{document.title}</h1>
        </section>
    )
}