import type { Folder } from '../types/folder';


export const Folders: Folder[] = [
    {
        id: 1,
        name: "Work Documents",
        color: "#FF5733",
        createdAt: new Date("2023-01-15T10:00:00Z"),
        updatedAt: new Date("2023-06-20T12:00:00Z"),
        icon: "briefcase",
        docs: [
            {
                id: 1,
                title: "Project Proposal",
                pages: [
                    { content: "This is the content of the project proposal." }
                ]
            },
            {
                id: 2,
                title: "Meeting Notes",
                pages: [
                    { content: "These are the notes from the last meeting." }
                ]
            }
        ]
    },
    {
        id: 2,
        name: "Personal Documents",
        color: "#33FF57",
        createdAt: new Date("2022-11-05T09:30:00Z"),
        updatedAt: new Date("2023-05-18T14:45:00Z"),
        icon: "user",
        docs: [
            {
                id: 3,
                title: "Travel Itinerary",
                pages: [
                    { content: "This is the travel itinerary for my upcoming trip." }
                ]
            }
        ]
    }
]