import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css";
import "swiper/css/autoplay";
import "swiper/css/pagination";
import "swiper/css/navigation";

import "./campusGallery.css";

function CampusGallery() {
  const galleryImages = [
    { src: "/images/campus1.jpg" },
    { src: "/images/campus2.jpg"},
    { src: "/images/campus3.jpg" },
    // Add more images here
  ];

  return (
    <section className="gallery-slider">
      <h2>📸 Gallery</h2>
      <p>Explore our beautiful campus and vibrant student life!</p>

      <Swiper
        spaceBetween={20}
        slidesPerView={3}
        loop={true}
        autoplay={{ delay: 2000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        navigation={true}
        modules={[Autoplay, Pagination, Navigation]}
        className="mySwiper"
      >
        {galleryImages.map((img, index) => (
          <SwiperSlide key={index}>
            <div className="slide">
              <img src={img.src} alt={img.title} className="slide-image" />
              <div className="slide-title">{img.title}</div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}

export default CampusGallery;
