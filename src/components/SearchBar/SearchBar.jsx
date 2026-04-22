import toast, { Toaster } from 'react-hot-toast';
import css from './SearchBar.module.css';
const SearchBar = ({ onSubmit }) => {
  const handleSubmit = e => {
    e.preventDefault();
    const form = e.currentTarget;
    const searchValue = form.elements.search.value.trim();
    if (!searchValue) {
      toast.error('Please enter a search query.');
      return;
    }
    onSubmit(searchValue);
    form.reset();
  };
  return (
    <header className={css.header}>
      <form className={css.headerForm} onSubmit={handleSubmit}>
        <input
          className={css.formInput}
          type="text"
          autoComplete="off"
          autoFocus
          placeholder="Search images and photos"
          name="search"
        />
        <button className={css.formBtn} type="submit">
          Search
        </button>
      </form>
      <Toaster position="top-right" reverseOrder={false} />
    </header>
  );
};

export default SearchBar;
