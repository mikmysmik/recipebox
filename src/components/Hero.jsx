function Hero({ search, setSearch, onSearch }) {
  const decorations = [
    { name: "tomato", className: "deco-tomato" },
    { name: "accent-rays", className: "deco-rays" },
    { name: "leaf-dark", className: "deco-leaf-dark" },
    { name: "heart-doodle", className: "deco-heart" },
    { name: "leaf-light", className: "deco-leaf-light" },
    { name: "sparkle-white", className: "deco-sparkle-white" },
    { name: "sparkle-white", className: "deco-sparkle-white-2" },
    { name: "leaf-bottom", className: "deco-leaf-bottom" },
    { name: "leaf-bottom", className: "deco-leaf-bottom-2" },
    { name: "leaf-bottom", className: "deco-leaf-bottom-3" },
    { name: "leaf-bottom", className: "deco-leaf-bottom-4" },
    { name: "leaf-bottom", className: "deco-leaf-bottom-5" },
    { name: "leaf-bottom", className: "deco-leaf-bottom-6" },
    { name: "sparkle-green", className: "deco-sparkle-green" },
    { name: "sparkle-green", className: "deco-sparkle-green-2" },
    
  ];

  return (
    <section className="hero">

    <div className="hero-green-shape" />

    <div className="hero-content">
        <h1>
          Find your next
          <br />
          favorite recipe
        </h1>

        <form
          className="hero-search"
          onSubmit={(e) => {
            e.preventDefault();
            onSearch();
          }}
        >
          <span className="hero-search-icon">⌕</span>

          <input
            type="text"
            placeholder="Search recipes, ingredients..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search recipes and ingredients"
          />

          <button type="submit" aria-label="Search recipes">
            <svg
              className="search-arrow"
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14" />
              <path d="m13 6 6 6-6 6" />
            </svg>
          </button>

        </form>
      </div>

      <div className="hero-illustration">
        

        {decorations.map((item) => (
          <img
            key={item.className}
            src={`/images/hero/decorations/${item.name}.png`}
            alt=""
            className={`hero-decoration ${item.className}`}
          />
        ))}

        <img
          src="/images/hero/chef-cat-tail.png"
          alt=""
          className="hero-cat-tail"
        />

        <img
          src="/images/hero/chef-cat-face.png"
          alt="Cute cat chef"
          className="hero-cat-face"
        />

        <img
          src="/images/hero/chef-cat-left.png"
          alt="Cute cat chef left"
          className="hero-cat-left"
        />

        <img
          src="/images/hero/chef-cat-right.png"
          alt="Cute cat chef right"
          className="hero-cat-right"
        />

        <img
          src="/images/hero/salad.png"
          alt=""
          className="hero-salad"
        />

        <img
          src="/images/hero/salad-bowl.png"
          alt="Decorative salad bowl"
          className="hero-bowl"
        />
      </div>
    </section>
  );
}

export default Hero;
