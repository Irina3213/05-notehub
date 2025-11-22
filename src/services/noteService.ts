import axios from "axios";
import type { Note, NoteTag } from '../types/note';

const BASE_URL = 'https://notehub-public.goit.study/api';
const API_TOKEN = import.meta.env.VITE_NOTEHUB_TOKEN;

const api = axios.create({
    baseURL: BASE_URL,
    headers: {
        Authorization: `Bearer ${API_TOKEN}`,
    },
});

export interface FetchNotesResponse {
    notes: Note[];
    totalPages: number;
}

export interface FetchNotesParams {
    page?: number;
    perPage?: number;
    search?: string;
}

export interface CreateNoteData {
    title: string;
    content: string;
    tag: NoteTag;
}

export const noteService = {
    fetchNotes: async (params: FetchNotesParams = {}): Promise<FetchNotesResponse> => {
        const response = await api.get<FetchNotesResponse>('/notes', { params });
        return response.data;
    },

    createNote: async (noteData: CreateNoteData): Promise<Note> => {
        const response = await api.post<Note>('/notes', noteData);
        return response.data;
    },

    deleteNote: async (id: string): Promise<Note> => {
        const response = await api.delete<Note>(`/notes/${id}`);
        return response.data;
    },
};
