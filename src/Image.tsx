
type ImageProps = {
  URL: string;
  style: string;
};



const Image = ({ URL , style }: ImageProps  ) => {
  return (
    <div className={style}>
      <img src={URL} alt="Uploaded Image" />
    </div>
  );
};

export default Image;


// w-28 h-28 absolute top-8 left-4