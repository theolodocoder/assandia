"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import Link from "next/link";
import { useDebounce } from "use-debounce";

// UI Components from shadcn/ui
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  PaginationEllipsis,
} from "@/components/ui/pagination";

// Custom Components & Contexts
import ProductCard from "@/components/product/ProductCard";
import { useCart } from "@/contexts/CartContext";

// Icons
import { Filter, ChevronDown } from "lucide-react";
import { toast } from "sonner";
import { ExtendedProduct } from "@/data/products";
import { set } from "react-hook-form";

// Define the type for a single product
type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
};

// Define the type for the props this component receives from the server
type ProductsClientProps = {
  products: ExtendedProduct[];
  allCategories: string[];
  totalPages: number;
  totalProductsCount: number;
  initialFilters: {
    searchQuery: string;
    selectedCategory: string;
    priceRange: [number, number];
    currentPage: number;
  };
};

export default function ProductsClient({
  products,
  allCategories,
  totalPages,
  totalProductsCount,
  initialFilters,
}: ProductsClientProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { addItem } = useCart();

  // State for the interactive filter controls, initialized from server-passed props
  const [selectedCategory, setSelectedCategory] = useState(
    initialFilters.selectedCategory
  );
  const [priceRange, setPriceRange] = useState<[number, number]>(
    initialFilters.priceRange
  );
  const [filtersOpen, setFiltersOpen] = useState(false);

  // Debounce the price range to avoid too many requests while dragging the slider
  const [debouncedPriceRange] = useDebounce(priceRange, 500);

  // This function builds the new URL with updated filters and pushes it to the router
  const updateURL = useCallback(() => {
    const params = new URLSearchParams(searchParams.toString());

    // Update category param
    if (selectedCategory && selectedCategory !== "All") {
      const categorySlug = selectedCategory.toLowerCase().replace(/\s+/g, "-");
      params.set("category", categorySlug);
    } else {
      params.delete("category");
    }

    // Update price param
    if (debouncedPriceRange[0] > 0 || debouncedPriceRange[1] < 1000) {
      params.set(
        "price",
        `${debouncedPriceRange[0]}-${debouncedPriceRange[1]}`
      );
    } else {
      params.delete("price");
    }

    // Reset to page 1 whenever filters change
    params.delete("page");

    // Push the new URL to the router. This will re-render the server component.
    router.push(`${pathname}?${params.toString()}`);
  }, [selectedCategory, debouncedPriceRange, pathname, router, searchParams]);

  // This effect listens for changes in filters and triggers the URL update
  useEffect(() => {
    // We prevent the initial render from re-triggering a navigation
    if (
      initialFilters.selectedCategory !== selectedCategory ||
      initialFilters.priceRange[0] !== debouncedPriceRange[0] ||
      initialFilters.priceRange[1] !== debouncedPriceRange[1]
    ) {
      updateURL();
    }
  }, [selectedCategory, debouncedPriceRange, updateURL, initialFilters]);

  // Navigate to the base path to clear all filters
  const clearAllFilters = () => {
    setSelectedCategory("All");
    setPriceRange([0, 1000]);
  };

  // Helper to create page URLs for pagination links
  const createPageURL = (pageNumber: number | string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", String(pageNumber));
    return `${pathname}?${params.toString()}`;
  };

  const handleAddToCart = (product: Product) => {
    addItem(product);
    toast("Added to cart", {
      description: `${product.name} has been added to your cart.`,
    });
  };

  const startIndex = (initialFilters.currentPage - 1) * 6;

  return (
    <div className="min-h-screen py-8 bg-background">
      <div className="container mx-auto px-4">
        <div className="mb-8 text-center md:text-left">
          <h1 className="text-3xl md:text-4xl font-light text-foreground mb-4 tracking-wide">
            Our Products
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground font-light">
            Browse our complete collection of premium sanitary wares
          </p>
          {initialFilters.searchQuery && (
            <p className="text-base text-primary mt-2">
              Search results for:{" "}
              <span className="font-medium">
                "{initialFilters.searchQuery}"
              </span>
            </p>
          )}
        </div>

        {/* Mobile Filter Toggle */}
        <div className="lg:hidden mb-6">
          <Collapsible open={filtersOpen} onOpenChange={setFiltersOpen}>
            <CollapsibleTrigger asChild>
              <Button
                variant="outline"
                className="w-full justify-between font-light"
              >
                <div className="flex items-center gap-2">
                  <Filter className="h-4 w-4" />
                  Filters{" "}
                  {selectedCategory !== "All" && `(${selectedCategory})`}
                </div>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    filtersOpen ? "rotate-180" : ""
                  }`}
                />
              </Button>
            </CollapsibleTrigger>
            <CollapsibleContent className="mt-4">
              <Card className="shadow-sm border bg-card">
                <CardContent className="p-6 space-y-6">
                  {/* Category Filter */}
                  <div>
                    <h3 className="font-medium mb-3 text-foreground">
                      Categories
                    </h3>
                    <div className="grid grid-cols-2 gap-2">
                      {allCategories.map((category) => (
                        <Button
                          key={category}
                          variant={
                            selectedCategory === category ? "default" : "ghost"
                          }
                          size="sm"
                          className="font-light"
                          onClick={() => setSelectedCategory(category)}
                        >
                          {category}
                        </Button>
                      ))}
                    </div>
                  </div>
                  {/* Price Filter */}
                  <div>
                    <h3 className="font-medium mb-3 text-foreground">
                      Price Range
                    </h3>
                    <Slider
                      value={priceRange}
                      onValueChange={(value) =>
                        setPriceRange(value as [number, number])
                      }
                      max={1000}
                      min={0}
                      step={10}
                    />
                  </div>
                </CardContent>
              </Card>
            </CollapsibleContent>
          </Collapsible>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Desktop Filters Sidebar */}
          <div className="hidden lg:block lg:col-span-1">
            <Card className="sticky top-24 shadow-sm border bg-card">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-3 text-lg font-light text-foreground">
                  <Filter className="h-5 w-5 text-primary" />
                  Filters
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-8">
                <div>
                  <h3 className="font-medium mb-4 text-foreground tracking-wide">
                    Categories
                  </h3>
                  <div className="space-y-2">
                    {allCategories.map((category) => (
                      <Button
                        key={category}
                        variant={
                          selectedCategory === category ? "default" : "ghost"
                        }
                        className="w-full justify-start font-light"
                        onClick={() => setSelectedCategory(category)}
                      >
                        {category}
                      </Button>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="font-medium mb-4 text-foreground tracking-wide">
                    Price Range
                  </h3>
                  <div className="space-y-6">
                    <div className="px-2">
                      <Slider
                        value={priceRange}
                        onValueChange={(value) =>
                          setPriceRange(value as [number, number])
                        }
                        max={1000}
                        min={0}
                        step={10}
                      />
                    </div>
                    <div className="flex justify-between items-center">
                      <div className="bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                        ${priceRange[0]}
                      </div>
                      <span className="text-muted-foreground text-sm">to</span>
                      <div className="bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                        ${priceRange[1]}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="pt-4 border-t border-border">
                  <Button
                    variant="outline"
                    onClick={clearAllFilters}
                    className="w-full font-light"
                  >
                    Clear All Filters
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Product Grid and Pagination */}
          <div className="lg:col-span-3">
            <p className="text-muted-foreground font-light mb-6">
              Showing{" "}
              <span className="font-medium text-primary">
                {startIndex + 1}-{Math.min(startIndex + 6, totalProductsCount)}
              </span>{" "}
              of{" "}
              <span className="font-medium text-primary">
                {totalProductsCount}
              </span>{" "}
              products
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  showAddToCart
                  onAddToCart={() => handleAddToCart(product)}
                />
              ))}
            </div>

            {totalPages > 1 && (
              <div className="mt-12 flex justify-center">
                <Pagination>
                  <PaginationContent>
                    <PaginationItem>
                      {initialFilters.currentPage > 1 ? (
                        <PaginationPrevious
                          href={createPageURL(initialFilters.currentPage - 1)}
                        />
                      ) : (
                        <PaginationPrevious className="opacity-50 cursor-not-allowed" />
                      )}
                    </PaginationItem>
                    {/* Simplified pagination links for clarity */}
                    {Array.from({ length: totalPages }).map((_, i) => (
                      <PaginationItem key={i}>
                        <PaginationLink
                          href={createPageURL(i + 1)}
                          isActive={initialFilters.currentPage === i + 1}
                        >
                          {i + 1}
                        </PaginationLink>
                      </PaginationItem>
                    ))}
                    <PaginationItem>
                      {initialFilters.currentPage < totalPages ? (
                        <PaginationNext
                          href={createPageURL(initialFilters.currentPage + 1)}
                        />
                      ) : (
                        <PaginationNext className="opacity-50 cursor-not-allowed" />
                      )}
                    </PaginationItem>
                  </PaginationContent>
                </Pagination>
              </div>
            )}

            {products.length === 0 && (
              <div className="text-center py-20 col-span-full">
                <div className="mb-6">
                  <div className="w-20 h-20 mx-auto mb-4 bg-muted flex items-center justify-center rounded-full">
                    <Filter className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <h3 className="text-xl font-light text-foreground mb-2">
                    No products found
                  </h3>
                  <p className="text-muted-foreground font-light">
                    Try adjusting your filters to find what you're looking for.
                  </p>
                </div>
                <Button
                  variant="outline"
                  onClick={clearAllFilters}
                  className="font-light"
                >
                  Clear All Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
