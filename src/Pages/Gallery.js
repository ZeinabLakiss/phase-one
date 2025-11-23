// src/Pages/Gallery.js
import { useState } from 'react';
import '../Styles/Gallery.css';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [activeFilter, setActiveFilter] = useState('all');

  const galleryImages = [
    {
      id: 1,
      src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      alt: "Restaurant Interior",
      category: "interior",
      title: "Elegant Dining Space"
    },
    {
      id: 2,
      src: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      alt: "Fresh Pasta",
      category: "food",
      title: "Handmade Pasta"
    },
    {
      id: 3,
      src: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      alt: "Wood Fired Pizza",
      category: "food",
      title: "Wood-Fired Pizza"
    },
    {
      id: 4,
      src: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      alt: "Gourmet Burger",
      category: "food",
      title: "Gourmet Specialties"
    },
    {
      id: 5,
      src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      alt: "Wine Collection",
      category: "interior",
      title: "Wine Collection"
    },
    {
      id: 6,
      src: "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      alt: "Dessert Platter",
      category: "food",
      title: "Artisan Desserts"
    },
    {
      id: 7,
      src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      alt: "Chef Cooking",
      category: "chef",
      title: "Expert Chef Team"
    },
    {
      id: 8,
      src: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      alt: "Bar Area",
      category: "interior",
      title: "Modern Bar"
    },
    {
      id: 9,
      src: "https://images.unsplash.com/photo-1572715376701-98568319fd0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      alt: "Private Dining",
      category: "interior",
      title: "Private Events"
    }
  ];

  const filteredImages = activeFilter === 'all' 
    ? galleryImages 
    : galleryImages.filter(image => image.category === activeFilter);

  const categories = [
    { key: 'all', label: 'All Photos' },
    { key: 'food', label: 'Food' },
    { key: 'interior', label: 'Restaurant' },
    { key: 'chef', label: 'Our Team' }
  ];

  return (
    <div className="gallery-page">
      {/* Hero Section */}
      <section className="gallery-hero">
        <div className="gallery-hero-content">
          <h1>Our Gallery</h1>
          <p>Experience the essence of Gusto Italiano through our lens</p>
        </div>
      </section>

      <div className="gallery-container">
        {/* Filter Buttons */}
        <div className="gallery-filters">
          {categories.map(category => (
            <button
              key={category.key}
              className={`filter-btn ${activeFilter === category.key ? 'active' : ''}`}
              onClick={() => setActiveFilter(category.key)}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="gallery-grid">
          {filteredImages.map(image => (
            <div 
              key={image.id} 
              className="gallery-item"
              onClick={() => setSelectedImage(image)}
            >
              <div className="image-container">
                <img src={image.src} alt={image.alt} />
                <div className="image-overlay">
                  <div className="overlay-content">
                    <h4>{image.title}</h4>
                    <span className="view-btn">View</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {selectedImage && (
          <div className="lightbox" onClick={() => setSelectedImage(null)}>
            <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
              <button 
                className="close-btn"
                onClick={() => setSelectedImage(null)}
                aria-label="Close lightbox"
              >
                &times;
              </button>
              <img src={selectedImage.src} alt={selectedImage.alt} />
              <div className="lightbox-info">
                <h3>{selectedImage.title}</h3>
                <p>{selectedImage.alt}</p>
              </div>
            </div>
          </div>
        )}

        {/* CTA Section */}
        <section className="gallery-cta">
          <div className="cta-content">
            <h2>Ready to Experience Our Cuisine?</h2>
            <p>Book your table today and taste the difference</p>
            <div className="cta-buttons">
              <button className="btn btn-primary" onClick={() => window.location.href = '/reservations'}>
                Make a Reservation
              </button>
              <button className="btn btn-secondary" onClick={() => window.location.href = '/menu'}>
                View Our Menu
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Gallery;