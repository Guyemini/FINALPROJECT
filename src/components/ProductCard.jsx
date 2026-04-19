function ProductCard({ name, price }) {
  return (
    <div className="card">
      <h3>{name}</h3>
      <p>{price} ₪</p>
      <button>הוסף לעגלה</button>
    </div>
  );
}

export default ProductCard;