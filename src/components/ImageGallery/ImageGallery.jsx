import ImageCard from '../ImageCard/ImageCard';
import css from './ImageGallery.module.css';
const ImageGallery = ({ photos, modalIsOpen }) => {
  return (
    <ul className={css.photoList}>
      {photos.map(photo => {
        return (
          <li className={css.photoItem} key={photo.id}>
            <ImageCard photo={photo} modalIsOpen={modalIsOpen} />
          </li>
        );
      })}
    </ul>
  );
};

export default ImageGallery;
