import { useState } from "react";

const SLIDES = [
  {
    id: 1,
    title: "Kanto Starters",
    description: "Bulbasaur, Charmander, and Squirtle – build your first team.",
    badge: "Starter set",
    image:
      "https://images.pokemontcg.io/base1/44_hires.png", 
  },
  {
    id: 2,
    title: "Electric Favorites",
    description: "Pikachu and friends to power up your collection.",
    badge: "Fan favorite",
    image:
      "https://images.pokemontcg.io/base1/58_hires.png", 
  },
  {
    id: 3,
    title: "Legendary Fire",
    description: "Charizard and other legendary pulls from classic sets.",
    badge: "Legendary pulls",
    image:
      "https://images.pokemontcg.io/base1/4_hires.png",
  },
];

export default function Home() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % SLIDES.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  };

  const current = SLIDES[currentIndex];

  return (
    <main className="home-page">
      <section className="home-hero">
        <div className="home-hero-text">
          <h1 className="home-hero-title">eCommerce V2</h1>
          <p className="home-hero-subtitle">
            Browse classic Pokémon cards, booster packs, and graded slabs.
          </p>
          <a href="/products" className="home-hero-cta">
            View Products
          </a>
        </div>

        <div className="home-hero-card">
          <span className="home-hero-tag">Live demo</span>
          <p className="home-hero-card-text">
            Pokémon marketplace
          </p>
          <p className="home-hero-card-meta">
            Explore filtering by price and type on the Products page.
          </p>
        </div>
      </section>

      <section className="home-slider-section">
        <header className="home-slider-header">
          <h2 className="home-slider-title">Featured collections</h2>
          <p className="home-slider-subtitle">
            Use the arrows or dots to slide between featured Pokémon themes.
          </p>
        </header>

        <div className="home-slider">
          <button
            type="button"
            className="home-slider-arrow home-slider-arrow-left"
            onClick={prevSlide}
            aria-label="Previous slide"
          >
            ‹
          </button>

          <article className="home-slider-card">
            <div className="home-slider-image-wrap">
              <img
                src={current.image}
                alt={current.title}
                className="home-slider-image"
              />
            </div>
            <div className="home-slider-content">
              <span className="home-slider-badge">{current.badge}</span>
              <h3 className="home-slider-card-title">{current.title}</h3>
              <p className="home-slider-card-text">{current.description}</p>
              <a href="/products" className="home-slider-link">
                Shop this collection
              </a>
            </div>
          </article>

          <button
            type="button"
            className="home-slider-arrow home-slider-arrow-right"
            onClick={nextSlide}
            aria-label="Next slide"
          >
            ›
          </button>
        </div>

        <div className="home-slider-dots">
          {SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              className={
                idx === currentIndex
                  ? "home-slider-dot home-slider-dot-active"
                  : "home-slider-dot"
              }
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
