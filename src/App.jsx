import { useState, useEffect } from 'react';
import fethSearchingPhotos from './services/api.js';
import SearchBar from './components/SearchBar/SearchBar.jsx';
import toast, { Toaster } from 'react-hot-toast';
import ImageGallery from './components/ImageGallery/ImageGallery.jsx';
import LoadMoreBtn from './components/LoadMoreBtn/LoadMoreBtn.jsx';
import Loader from './components/Loader/Loader.jsx';
import ErrorMessage from './components/ErrorMessage/ErrorMessage.jsx';
import ImageModal from './components/ImageModal/ImageModal.jsx';
function App() {
  const [query, setQuery] = useState('');
  const [articles, setArticles] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [modalIsOpen, setIsOpen] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [showLoadMore, setShowLoadMore] = useState(true);
  function openModal(photo) {
    setSelectedPhoto(photo);
    setIsOpen(true);
  }

  function closeModal() {
    setSelectedPhoto(null);
    setIsOpen(false);
  }
  useEffect(() => {
    if (!query) {
      return;
    }
    async function fethData() {
      try {
        setLoading(true);
        const { results, total_pages } = await fethSearchingPhotos(query, page);
        if (results.lenth === 0) {
          toast.error('Please enter a correct search query.');
          return;
        }
        setError(false);
        setArticles(prev => {
          return [...prev, ...results];
        });
        if (total_pages <= page) {
          setShowLoadMore(false);
        }
      } catch (err) {
        setError(true);
        console.log(err);
      } finally {
        setLoading(false);
      }
    }
    fethData();
  }, [query, page]);
  const handleLoadMore = () => {
    setPage(page + 1);
  };
  // console.log(articles);
  const onSubmit = queryPhoto => {
    setArticles([]);
    setPage(1);
    setQuery(queryPhoto);
  };
  return (
    <div className="wrapper">
      <SearchBar onSubmit={onSubmit} />
      {error && <ErrorMessage />}
      {articles.length !== 0 && (
        <ImageGallery photos={articles} modalIsOpen={openModal} />
      )}
      {loading && <Loader />}
      {articles.length !== 0 && showLoadMore && (
        <LoadMoreBtn handleLoadMore={handleLoadMore} />
      )}
      <ImageModal
        modalIsOpen={modalIsOpen}
        closeModal={closeModal}
        selectedPhoto={selectedPhoto}
      />
      <Toaster position="top-right" reverseOrder={false} />
    </div>
  );
}

export default App;
