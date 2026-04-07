export default function ProductCard({ product }) {
  return (
    <div className="border p-4 rounded-xl shadow hover:shadow-lg transition">
      <h3 className="font-bold">{product.name}</h3>
      <p>Rp {product.price.toLocaleString()}</p>
    </div>
  );
}