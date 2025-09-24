/** @format */
import {useState} from 'react';
import './Slider.css';

function Slider({images}) {
  const [activeIndex, setActiveIndex] = useState (0);

  const handleClick = clickedIndex => {
    setActiveIndex (clickedIndex);
  };

  const handlePrev = () => {
    setActiveIndex (prev => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex (prev => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="slider-container">

      <div className="big-image-wrapper">
        <img
          src={images[activeIndex]}
          alt="Active"
          className="big-image active"
        />
      </div>

      <div className="thumbnails">
        {images.map ((img, idx) => (
          <img
            key={idx}
            src={img}
            alt={`Thumbnail ${idx}`}
            onClick={() => handleClick (idx)}
            className={`thumbnail ${idx === activeIndex ? 'active' : ''}`}
          />
        ))}
      </div>

      <div className="buttons">
        <button onClick={handlePrev}>⟵ Prev</button>
        <button onClick={handleNext}>Next ⟶</button>
      </div>
    </div>
  );
}

export default Slider;
