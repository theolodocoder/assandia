import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Product } from "@/contexts/CartContext";
import Link from "next/link";
import Image from "next/image";
import { ExtendedProduct } from "@/data/products";

interface ProductCardProps {
  product: ExtendedProduct;
  showAddToCart?: boolean;
  onAddToCart?: (product: ExtendedProduct) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({
  product,
  showAddToCart = false,
  onAddToCart,
}) => {
  return (
    <Card className="group modern-hover clean-card overflow-hidden">
      <CardContent className="p-0">
        <div className="aspect-square overflow-hidden relative bg-accent/20">
          <Image
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            fill
            priority
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />
          {product.category && (
            <Badge
              variant="secondary"
              className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm text-foreground/80 border-0 font-light text-xs"
            >
              {product.category}
            </Badge>
          )}
        </div>
        <div className="p-6">
          <h3 className="text-lg font-medium text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
            {product.name}
          </h3>
          <p className="text-xl font-light text-primary">
            ${product.price.toFixed(2)}
          </p>
        </div>
      </CardContent>
      <CardFooter className="p-6 pt-0 flex gap-3">
        <Button
          asChild
          variant="outline"
          className="flex-1 border-border hover:bg-accent/50 font-light"
        >
          <Link href={`/products/${product.id}`}>View Details</Link>
        </Button>
        {showAddToCart && onAddToCart && (
          <Button
            onClick={() => onAddToCart(product)}
            className="flex-1 premium-button"
          >
            Add to Cart
          </Button>
        )}
      </CardFooter>
    </Card>
  );
};

export default ProductCard;
