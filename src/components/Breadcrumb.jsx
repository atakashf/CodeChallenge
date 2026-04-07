export default function Breadcrumb({ category, subcategory, brand, findName, categories, subCategories, brands }) {
  return (
    <nav className="product-breadcrumb mb-4" aria-label="breadcrumb">
      <span>Home</span>
      {category && ` / ${findName(categories, category)}`}
      {subcategory && ` / ${findName(subCategories, subcategory)}`}
      {brand && ` / ${findName(brands, brand)}`}
    </nav>
  );
}
