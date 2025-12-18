import type { Document }  from './doc';

export type Folder = {
    id: number;
    name: string;
    color: string;
    createdAt: Date;
    updatedAt: Date;
    icon?: string;
    docs?: Document[];
}