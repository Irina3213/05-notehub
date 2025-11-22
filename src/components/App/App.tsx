import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { noteService } from '../../services/noteService';
import NoteList from '../NoteList/NoteList';
import SearchBox from '../SearchBox/SearchBox';
import Pagination from '../Pagination/Pagination';
import Modal from '../Modal/Modal';
import NoteForm from '../NoteForm/NoteForm';
import { useDebounce } from '../../hooks/useDebounce';
import css from './App.module.css';
import type { FetchNotesResponse } from '../../services/noteService';

function App() {
	const [currentPage, setCurrentPage] = useState(1);
	const [searchTerm, setSearchTerm] = useState('');
	const [isModalOpen, setIsModalOpen] = useState(false);

	const debouncedSearchTerm = useDebounce(searchTerm, 300);

	const {
		data: notesData,
		isLoading,
		error,
	} = useQuery<FetchNotesResponse>({
		queryKey: ['notes', currentPage, debouncedSearchTerm],
		queryFn: () => noteService.fetchNotes({
			page: currentPage,
			perPage: 12,
			search: debouncedSearchTerm || undefined,
		}),
	});

	const handleSearchChange = (term: string) => {
		setSearchTerm(term);
		setCurrentPage(1);
	};

	const handlePageChange = (selectedPage: number) => {
		setCurrentPage(selectedPage);
	};

	const hasNotes = notesData && notesData.notes && notesData.notes.length > 0;
	const totalPages = notesData?.totalPages || 0;

	return (
      <div className={css.app}>
	    <header className={css.toolbar}>
			<SearchBox value={searchTerm} onChange={handleSearchChange} />
		{totalPages > 1 && (
          <Pagination
		  currentPage={currentPage}
		  totalPages={totalPages}
		  onPageChange={handlePageChange}
		  />
		)}
		<button
           className={css.button}
		   onClick={() => setIsModalOpen(true)}
		>
			Create note +
		</button>   
      </header>

	  {isLoading && <div>Loading...</div>}
	  {error && <div>Error loading notes</div>}

      {hasNotes && notesData && (
		<NoteList
		notes={notesData.notes}
		/>
	  )}

	  {!isLoading && !hasNotes && !error && (
		<div>No notes found</div>
	  )}
      {isModalOpen && (
	  <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
		<NoteForm
		   onCancel={() => setIsModalOpen(false)}
		/>   
		</Modal> 
	  )}
      </div>
	);
}

export default App;