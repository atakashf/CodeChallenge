import ProductCard from "./ProductCard";

export default function ProductList({ products }) {
  if (!products.length) {
    return <p>No products found</p>;
  }

  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </section>
  );
}