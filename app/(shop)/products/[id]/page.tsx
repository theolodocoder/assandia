"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  products,
  ExtendedProduct,
  ProductSpecification,
} from "@/data/products";
import { useCart } from "@/contexts/CartContext";
import {
  ArrowLeft,
  ShoppingCart,
  Star,
  ChevronDown,
  ZoomIn,
  Plus,
  Minus,
} from "lucide-react";
import ImageGallery from "@/components/product/ImageGallery";
import ProductDetailsAccordion from "@/components/product/ProductDetailsAccordion";
import ProductSpecifications from "@/components/product/ProductSpecification";
import { toast } from "sonner";
interface ProductDetailPageProps {
  params: Promise<{ id: string }>;
}

const ProductDetail = ({ params }: ProductDetailPageProps) => {
  const resolvedParams = useParams<{ id: string }>();
  const { addItem } = useCart();

  const product = products.find((p) => p.id === resolvedParams?.id) as
    | ExtendedProduct
    | undefined;

  // State for product customization
  const [selectedSpecs, setSelectedSpecs] = useState<{ [key: string]: string }>(
    {}
  );
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [currentPrice, setCurrentPrice] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [expandedSections, setExpandedSections] = useState<{
    [key: string]: boolean;
  }>({
    overview: true,
  });

  // Initialize selected specs and price
  useEffect(() => {
    if (product) {
      const initialSpecs: { [key: string]: string } = {};
      product.specifications.forEach((spec) => {
        initialSpecs[spec.name] = spec.options[0].value;
      });
      setSelectedSpecs(initialSpecs);
      setCurrentPrice(product.basePrice);
    }
  }, [product]);

  // Calculate price based on selected specifications
  useEffect(() => {
    if (product) {
      let price = product.basePrice;
      product.specifications.forEach((spec) => {
        const selectedOption = spec.options.find(
          (opt) => opt.value === selectedSpecs[spec.name]
        );
        if (selectedOption?.priceModifier) {
          price += selectedOption.priceModifier;
        }
      });
      setCurrentPrice(price);
    }
  }, [selectedSpecs, product]);

  const handleSpecChange = (specName: string, value: string) => {
    setSelectedSpecs((prev) => ({
      ...prev,
      [specName]: value,
    }));
  };

  const handleToggleSection = (section: string) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const incrementQuantity = () => setQuantity((prev) => prev + 1);
  const decrementQuantity = () => setQuantity((prev) => Math.max(1, prev - 1));

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Product Not Found</h1>
          <Button asChild>
            <Link href="/products">Back to Products</Link>
          </Button>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    const customizedProduct = {
      ...product,
      price: currentPrice,
      name: `${product.name}${
        Object.values(selectedSpecs).length > 0
          ? ` (${Object.values(selectedSpecs).join(", ")})`
          : ""
      }`,
    };

    for (let i = 0; i < quantity; i++) {
      addItem(customizedProduct);
    }

    toast("Added to cart", {
      description: `${quantity}x ${product.name} has been added to your cart.`,
    });
  };

  // Get related products from same category, if not enough then from other categories
  const sameCategory = products.filter(
    (p) => p.category === product.category && p.id !== product.id
  );
  const otherCategories = products.filter(
    (p) => p.category !== product.category && p.id !== product.id
  );
  const relatedProducts = [...sameCategory, ...otherCategories].slice(0, 3);

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 mb-8">
          <Button variant="ghost" asChild className="p-0">
            <Link href="/products" className="flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Products
            </Link>
          </Button>
          <span className="text-muted-foreground">/</span>
          <Badge variant="secondary">{product.category}</Badge>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16 relative">
          {/* Product Images */}
          <div className="space-y-4">
            <ImageGallery
              images={product.images}
              productName={product.name}
              currentIndex={currentImageIndex}
              onIndexChange={setCurrentImageIndex}
            />
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <Badge variant="secondary" className="mb-4">
                {product.category}
              </Badge>
              <h1 className="text-4xl font-bold text-foreground mb-4">
                {product.name}
              </h1>
              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-primary text-primary"
                    />
                  ))}
                </div>
                <span className="text-muted-foreground">(24 reviews)</span>
              </div>
              <div className="flex items-baseline gap-4">
                <p className="text-3xl font-bold text-primary">
                  ${currentPrice.toFixed(2)}
                </p>
                {currentPrice !== product.basePrice && (
                  <p className="text-xl text-muted-foreground line-through">
                    ${product.basePrice.toFixed(2)}
                  </p>
                )}
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-3">Description</h3>
              <p className="text-muted-foreground leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Product Specifications */}
            {product.specifications.length > 0 && (
              <ProductSpecifications
                specifications={product.specifications}
                selectedSpecs={selectedSpecs}
                onSpecChange={handleSpecChange}
              />
            )}

            {/* Quantity Selector */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Quantity
              </label>
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={decrementQuantity}
                  disabled={quantity <= 1}
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="min-w-[3rem] text-center font-medium text-lg">
                  {quantity}
                </span>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={incrementQuantity}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="space-y-4">
              <Button
                onClick={handleAddToCart}
                size="lg"
                // className="w-full bg-gradient-hero hover:bg-primary-hover text-lg py-6"
                className="w-full py-6 text-base"
              >
                <ShoppingCart className="mr-2 h-5 w-5" />
                Add to Cart - ${(currentPrice * quantity).toFixed(2)}
              </Button>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="bg-accent p-4 rounded-lg">
                  <p className="font-semibold">Free Shipping</p>
                  <p className="text-muted-foreground">On orders over $200</p>
                </div>
                <div className="bg-accent p-4 rounded-lg">
                  <p className="font-semibold">2 Year Warranty</p>
                  <p className="text-muted-foreground">
                    Manufacturer guarantee
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Product Details Accordion */}
        <div className="mb-16">
          <ProductDetailsAccordion
            details={product.details}
            expandedSections={expandedSections}
            onToggleSection={handleToggleSection}
          />
        </div>

        {/* Sticky Add to Cart */}
        <div className="fixed bottom-0 left-0 right-0 bg-background/95 backdrop-blur-sm border-t border-border p-4 lg:hidden z-50">
          <div className="container mx-auto flex items-center justify-between">
            <div>
              <p className="font-semibold text-lg">
                ${(currentPrice * quantity).toFixed(2)}
              </p>
              <p className="text-sm text-muted-foreground">Qty: {quantity}</p>
            </div>
            <Button
              onClick={handleAddToCart}
              // className="bg-gradient-section hover:bg-primary-hover px-8"
            >
              <ShoppingCart className="mr-2 h-4 w-4" />
              Add to Cart
            </Button>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="py-20 bg-gradient-to-b from-background to-muted/30">
            <div className="container mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-4xl font-light text-foreground mb-4">
                  You might also like
                </h2>
                <p className="text-muted-foreground text-lg">
                  Discover more premium sanitary wares
                </p>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                {relatedProducts.map((relatedProduct) => (
                  <Card
                    key={relatedProduct.id}
                    className="group hover:shadow-premium transition-all duration-700 border-0 bg-white overflow-hidden hover:-translate-y-2"
                  >
                    <CardContent className="p-0">
                      <Link
                        href={`/products/${relatedProduct.id}`}
                        className="block"
                      >
                        <div className="aspect-square overflow-hidden relative bg-gradient-to-br from-muted/30 to-muted/60">
                          <img
                            src={relatedProduct.image}
                            alt={relatedProduct.name}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                          />
                          <div className="absolute inset-0 bg-gradient-luxury opacity-0 group-hover:opacity-20 transition-opacity duration-500" />
                          <div className="absolute top-4 left-4">
                            <Badge
                              variant="secondary"
                              className="bg-white/90 text-foreground backdrop-blur-sm"
                            >
                              {relatedProduct.category}
                            </Badge>
                          </div>
                        </div>
                        <div className="p-6 space-y-4">
                          <h3 className="font-light text-xl mb-2 group-hover:text-primary transition-colors duration-300 line-clamp-2 leading-relaxed">
                            {relatedProduct.name}
                          </h3>
                          <p className="text-2xl font-light text-primary">
                            ${relatedProduct.price.toFixed(2)}
                          </p>
                          <Button
                            variant="outline"
                            className="w-full group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-all duration-300 h-11"
                          >
                            View Details
                          </Button>
                        </div>
                      </Link>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Add padding bottom for mobile sticky cart */}
        <div className="pb-20 lg:pb-0" />
      </div>
    </div>
  );
};

export default ProductDetail;
