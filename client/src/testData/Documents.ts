import type { Document } from '../types/doc';

export const testDocuments: Document[] = [
    {
        id: 1,
        title: "First Document",
        pages: [
            { content: "This is the content of the first page of the first document." },
            { content: "This is the content of the second page of the first document." }
        ]
    },
    {
        id: 2,
        title: "Second Document",
        pages: [
            { content: "This is the content of the only page of the second document." }
        ]
    },
    {
        id: 3,
        title: "Third Document",
        pages: [
            { content: "This is the content of the first page of the third document." },
            { content: "This is the content of the second page of the third document." },
            { content: "This is the content of the third page of the third document." }
        ]
    }
]