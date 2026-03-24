function ProductCard({ product, addToCart }) {

  return (
    <div 
      className="card"

      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "scale(1.05)";
        e.currentTarget.style.boxShadow = "0 10px 30px rgba(34,197,94,0.5)";

        const img = e.currentTarget.querySelector("img");
        img.style.transform = "scale(1.1)";
      }}

      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "scale(1)";
        e.currentTarget.style.boxShadow = "0 4px 15px rgba(0,0,0,0.4)";

        const img = e.currentTarget.querySelector("img");
        img.style.transform = "scale(1)";
      }}
    >

      {/* 🔥 BADGE */}
      <span className="badge">HOT 🔥</span>

      {/* 🖼 IMAGE */}
      <div className="image-container">
        <img src={product.imageUrl} alt={product.name} />
      </div>

      {/* 📦 DETAILS */}
      <div className="content">
        <h3>{product.name}</h3>

        <p className="price">₹{product.price}</p>

        <button onClick={() => addToCart(product)}>
          Add to Cart 🛒
        </button>
      </div>

    </div>
  );
}

export default ProductCard;