import { lazy } from 'react';

const NoteList = lazy(() => import('./NoteList'));
const EditNoteForm = lazy(() => import('./EditNoteForm'));

export { NoteList, EditNoteForm };
