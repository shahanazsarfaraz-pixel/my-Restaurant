
import React from "react";

function Gallery() {
  const images = [
    "photo-1517248135467-4c7edcad34c4",
    "photo-1513104890138-7c749659a591",
    "photo-1555939594-58d7cb561ad1",
    "photo-1473093295043-cdd812d0e601",
    "photo-1568901346375-23c9450c58cd",
    "photo-1414235077428-338989a2e8c0"
  ];

  return (
    <section className="container py-5 text-center">
      <p className="gold-text">OUR GALLERY</p>
      <h1>Our Delicious Moments</h1>

      <div className="row g-4 mt-3">
        {images.map((image, index) => (
          <div className="col-md-4 col-sm-6" key={index}>
            <div className="gallery-item">
              <img
                src={`https://images.unsplash.com/${image}?w=700`}
                alt={`Restaurant gallery ${index + 1}`}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Gallery;
