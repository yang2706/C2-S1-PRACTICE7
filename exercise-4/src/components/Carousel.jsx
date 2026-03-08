import React from "react";
import { useState } from "react";
import { BsArrowLeftCircleFill, BsArrowRightCircleFill } from "react-icons/bs";

export const Carousel = ({ images }) => {
  /* You will need to  use  state to mnage the current image */

  /* You will need to hanle the click on left and right button */

  /* You will need to manage the cases when we are on the last image or first image*/
  const [currentIndex, setcurrentIndex] = useState(0);

  function backSlide() {
    setcurrentIndex((backIndex) => 
      backIndex === 0 ? images.length-1 : backIndex-1
    );
  }

  function nextSlide() {
    setcurrentIndex((nextIndex) =>
      nextIndex === images.length-1 ? 0 : nextIndex+1
    );
  }
  return (
    <div className="carousel">
      <BsArrowLeftCircleFill className="arrow arrow-left" onClick={backSlide} />

      {/* YOu will need to display the current image, not the first one.. */}
      <img src={images[currentIndex].src} alt={images[currentIndex].alt} className="slide" />

      <BsArrowRightCircleFill className="arrow arrow-right" onClick={nextSlide}/>
    </div>
  );
};
