import { products } from "@/data/products";
import ProductsClient from "./products";

// This is a Server Component, so it can be async
export default async function ProductsPage({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  // 1. Get filter and pagination values from the URL search params
  const searchQuery =
    typeof searchParams.search === "string" ? searchParams.search : "";
  const categoryParam =
    typeof searchParams.category === "string" ? searchParams.category : "All";
  const page =
    typeof searchParams.page === "string" ? parseInt(searchParams.page) : 1;
  const priceParam =
    typeof searchParams.price === "string" ? searchParams.price : "0-1000";

  const [minPrice, maxPrice] = priceParam.split("-").map(Number);
  const ITEMS_PER_PAGE = 6;

  // Convert URL category to display format for filtering
  const categoryMap: { [key: string]: string } = {
    toilets: "Toilets",
    "wash-basins": "Wash basins",
    taps: "Taps",
    accessories: "Accessories",
  };
  const selectedCategory = categoryMap[categoryParam] || "All";

  // 2. Filter and search products on the server
  const filteredProducts = products.filter((product) => {
    const categoryMatch =
      selectedCategory === "All" || product.category === selectedCategory;
    const priceMatch = product.price >= minPrice && product.price <= maxPrice;
    const searchMatch =
      !searchQuery ||
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (product.description &&
        product.description
          .toLowerCase()
          .includes(searchQuery.toLowerCase())) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase());
    return categoryMatch && priceMatch && searchMatch;
  });

  // 3. Paginate the results on the server
  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  const startIndex = (page - 1) * ITEMS_PER_PAGE;
  const currentProducts = filteredProducts.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  const allCategories = [
    "All",
    ...Array.from(new Set(products.map((p) => p.category))),
  ];

  // 4. Pass the processed data and initial filter states to the client component
  return (
    <ProductsClient
      products={currentProducts}
      allCategories={allCategories}
      totalPages={totalPages}
      totalProductsCount={filteredProducts.length}
      initialFilters={{
        searchQuery,
        selectedCategory,
        priceRange: [minPrice, maxPrice],
        currentPage: page,
      }}
    />
  );
}
