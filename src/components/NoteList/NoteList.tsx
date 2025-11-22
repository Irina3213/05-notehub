import type { Note } from '../../types/note';
import css from './NoteList.module.css';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { noteService } from '../../services/noteService';

export interface NoteListProps {
    notes: Note[];
}

function NoteList({ notes }: NoteListProps) {
    const queryClient = useQueryClient();

    const deleteNoteMutation = useMutation({
        mutationFn: noteService.deleteNote,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['notes'] });
        },
    });

    const handleDeleteNote = (id: string) => {
        deleteNoteMutation.mutate(id);
    };

    return (
        <ul className={css.list}>
            {notes.map((note) => (
                <li key={note.id} className={css.listItem}>
                    <h2 className={css.title}>{note.title}</h2>
                    <p className={css.content}>{note.content}</p>
                    <div className={css.footer}>
                        <span className={css.tag}>{note.tag}</span>
                        <button
                          className={css.button}
                          onClick={() => handleDeleteNote(note.id)}
                          disabled={deleteNoteMutation.isPending}>
                            Delete
                          </button>
                    </div>
                </li>
            ))}
        </ul>
    );
}

export default NoteList;