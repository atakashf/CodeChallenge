import { useLoaderData, useSearchParams } from "react-router-dom";
import Breadcrumb from "../components/Breadcrumb";
import Filters from "../components/filters";
import ProductList from "../components/ProductList";

export default function Catalog() {
  const { categories, subCategories, brands, products } = useLoaderData();
  const [searchParams, setSearchParams] = useSearchParams();

  const category = searchParams.get("category") || "";
  const subcategory = searchParams.get("subcategory") || "";
  const brand = searchParams.get("brand") || "";

  const filteredSubCategories = subCategories.filter(
    (s) => s.categoryId === category,
  );
  const filteredBrands = brands.filter((b) => b.subCategoryId === subcategory);

  const filteredProducts = products.filter((p) => {
    if (!brand) return true;
    return p.brandId === brand;
  });
  const updateParam = (key, value) => {
    const newParams = new URLSearchParams(searchParams);

    if (value) newParams.set(key, value);
    else newParams.delete(key);

    if (key === "category") {
      newParams.delete("subcategory");
      newParams.delete("brand");
    }
    if (key === "subcategory") {
      newParams.delete("brand");
    }

    setSearchParams(newParams);
  };
  const resetFilters = () => setSearchParams({});

  const findName = (list, id) => list.find((i) => i.id === id)?.name;

  return (
    <div className="p-6">
      <Breadcrumb
        category={category}
        subcategory={subcategory}
        brand={brand}
        findName={findName}
        categories={categories}
        subCategories={subCategories}
        brands={brands}
      />

      <Filters
        categories={categories}
        filteredSubCategories={filteredSubCategories}
        filteredBrands={filteredBrands}
        category={category}
        subcategory={subcategory}
        brand={brand}
        updateParam={updateParam}
        resetFilters={resetFilters}
      />

      <ProductList products={filteredProducts} />
    </div>
  );
}
