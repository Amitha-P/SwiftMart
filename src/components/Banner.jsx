import "../styles/Banner.css";

function Banner() {
  return (
    <div className="banner">

      <img
        src="https://i.pinimg.com/736x/c8/5d/4b/c85d4ba0bd68019808fb367cd985a127.jpg"
        alt="Offer Banner"
      />

      <div className="banner-content">
        <h1>Big Shopping Sale</h1>

        <p>Up to 70% OFF on Fashion, Electronics & More</p>

        <button>Shop Now</button>
      </div>

    </div>
  );
}

export default Banner;