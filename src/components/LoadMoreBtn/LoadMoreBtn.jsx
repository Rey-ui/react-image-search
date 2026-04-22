import css from './LoadMoreBtn.module.css';
const LoadMoreBtn = ({ handleLoadMore }) => {
  return (
    <button className={css.loadMore} onClick={handleLoadMore}>
      Load More
    </button>
  );
};

export default LoadMoreBtn;
