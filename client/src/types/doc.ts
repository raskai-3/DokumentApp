import type { Page } from "./page";

export type Document = {
    id: number;
    title: string;
    pages: Page[];
}