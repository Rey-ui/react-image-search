import css from './ImageCard.module.css';

const ImageCard = ({ photo, modalIsOpen }) => {
  return (
    <div className={css.photoContainer}>
      <img
        className={css.photoImg}
        src={photo.urls.small}
        alt={photo.slug}
        onClick={() => {
          modalIsOpen(photo.urls.regular);
        }}
      />
    </div>
  );
};

export default ImageCard;
