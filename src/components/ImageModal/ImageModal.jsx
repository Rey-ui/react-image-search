import Modal from 'react-modal';
import css from './ImageModal.module.css';
Modal.setAppElement('#root');
const customStyles = {
  content: {
    top: '50%',
    left: '50%',
    right: 'auto',
    bottom: 'auto',
    marginRight: '-50%',
    transform: 'translate(-50%, -50%)',
    border: 'none',
    background: 'none',
    overflow: 'hidden',
    padding: 'none',
  },
};

const ImageModal = ({ modalIsOpen, closeModal, selectedPhoto }) => {
  return (
    <Modal
      isOpen={modalIsOpen}
      onRequestClose={closeModal}
      style={customStyles}
      contentLabel="Example Modal"
    >
      <img className={css.modalImg} src={selectedPhoto} alt="" />
    </Modal>
  );
};

export default ImageModal;
