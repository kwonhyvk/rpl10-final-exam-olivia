import { useState } from "react";

export default function Testimonials() {
  const reviews = [
    "/review1.jpg",
    "/review2.jpg",
    "/review3.jpg",
    "/review1.jpg",
    "/review2.jpg",
    "/review3.jpg",
  ];

  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
  setCurrent((prev) =>
    prev >= reviews.length - 3 ? 0 : prev + 1
  );
};

const prevSlide = () => {
  setCurrent((prev) =>
    prev <= 0 ? reviews.length - 3 : prev - 1
        );
    };


  return (
    <section className="testimonials">

      <h2>What people say about Team</h2>

      <div className="slider-container">

        <div
          className="slider-track"
          style={{
            transform: `translateX(-${current * 290}px)`
          }}
        >
          {reviews.map((image, index) => (
            <div className="review-card" key={index}>
              <img src={image} alt={`Review ${index + 1}`} />
            </div>
          ))}
        </div>

      </div>

      <div className="slider-buttons">
        <button onClick={prevSlide}>←</button>
        <button onClick={nextSlide}>→</button>
      </div>

    </section>
  );
}