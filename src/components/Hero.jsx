function Hero({ search, setSearch }) {
  const decorations = [
    { name: "tomato", className: "deco-tomato" },
    { name: "accent-rays", className: "deco-rays" },
    { name: "leaf-dark", className: "deco-leaf-dark" },
    { name: "heart-doodle", className: "deco-heart" },
    { name: "leaf-light", className: "deco-leaf-light" },
    { name: "sparkle-white", className: "deco-sparkle-white" },
    { name: "leaf-bottom", className: "deco-leaf-bottom" },
    { name: "sparkle-green", className: "deco-sparkle-green" },
  ];

  return (
    <section className="hero">

    <div className="hero-green-shape" />

    <div className="hero-content">
        <h1>
          Find your next
          <br />
          favorite recipe.
        </h1>

        <p className="hero-description">
          Fresh ideas, delicious meals,
          <br />
          and a little more happiness.
        </p>

        <img
          src="/images/hero/decorations/underline-yellow.png"
          alt=""
          className="hero-underline"
        />

        <div className="hero-search">
          <span className="hero-search-icon">⌕</span>

          <input
            type="text"
            placeholder="Search recipes, ingredients..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search recipes and ingredients"
          />

          <button
            type="button"
            aria-label="Search recipes"
          >
            →
          </button>
        </div>
      </div>

      <div className="hero-illustration">
        

        {decorations.map((item) => (
          <img
            key={item.name}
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
          src="/images/hero/salad-bowl.png"
          alt="Decorative salad bowl"
          className="hero-bowl"
        />
      </div>
    </section>
  );
}

export default Hero;
