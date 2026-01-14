import React from 'react';
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";

const images = [
    'blk.jpeg', // Replace with actual paths to product images
    'blk.jpeg',
    'blk.jpeg'
];

function Carousel() {
    const settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 3000
    };

    return (
        <div className="carousel-container">
            <Slider {...settings}>
                {images.map((img, index) => (
                    <div key={index}>
                        <img src={img} alt={`Slide ${index + 1}`} style={{ width: "100%", borderRadius: "8px" }} />
                    </div>
                ))}
            </Slider>
        </div>
    );
}

export default Carousel;
