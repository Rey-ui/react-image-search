import { FadeLoader } from 'react-spinners';

const Loader = () => {
  return (
    <>
      <FadeLoader
        color="#08f5cd"
        size={20}
        aria-label="PropagateLoader"
        data-testid="PropagateLoader"
      />
    </>
  );
};

export default Loader;
