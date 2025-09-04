"use client";

import { ShoppingCart, Menu, X, Search, User, ChevronDown } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/contexts/CartContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const Header = () => {
  const { itemCount } = useCart();
  const router = useRouter(); // Next.js router hook
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Use router.push for navigation
      router.push(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setIsMenuOpen(false);
      setSearchQuery("");
    }
  };

  return (
    <motion.header
      className="bg-white border-b border-border sticky top-10 z-50 shadow-sm"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.6, -0.05, 0.01, 0.99] }}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-8">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <h1 className="text-2xl font-semibold text-primary tracking-wide">
              ASSANDIA
            </h1>
          </Link>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex flex-1 max-w-xl mx-8">
            <form onSubmit={handleSearch} className="relative w-full">
              <Input
                type="text"
                placeholder="Search products"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-4 pr-12 py-2 w-full border-border focus:border-primary transition-colors"
              />
              <Button
                type="submit"
                variant="ghost"
                size="icon"
                className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8 hover:bg-primary/10"
              >
                <Search className="h-4 w-4 text-muted-foreground" />
              </Button>
            </form>
          </div>

          {/* Navigation - Desktop */}
          <nav className="hidden lg:flex items-center space-x-8">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="flex items-center gap-1 text-foreground hover:text-primary font-medium"
                >
                  Sanitary Wares
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="start"
                className="w-52 bg-white border shadow-lg"
              >
                <DropdownMenuItem asChild>
                  <Link
                    href="/products?category=toilets"
                    className="w-full flex items-center py-3 px-4 hover:bg-muted/50"
                  >
                    <span>Toilets & Water Closets</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link
                    href="/products?category=wash-basins"
                    className="w-full flex items-center py-3 px-4 hover:bg-muted/50"
                  >
                    <span>Wash Basins & Sinks</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link
                    href="/products?category=taps"
                    className="w-full flex items-center py-3 px-4 hover:bg-muted/50"
                  >
                    <span>Faucets & Taps</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link
                    href="/products?category=accessories"
                    className="w-full flex items-center py-3 px-4 hover:bg-muted/50"
                  >
                    <span>Bathroom Accessories</span>
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Link
              href="/about-us"
              className="text-foreground hover:text-primary transition-colors duration-300 font-medium"
            >
              About us
            </Link>

            <Link
              href="/help"
              className="text-foreground hover:text-primary transition-colors duration-300 font-medium"
            >
              Support
            </Link>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center space-x-2">
            {/* Search Icon - Mobile */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <Search className="h-5 w-5" />
            </Button>

            {/* Cart */}
            <Link href="/cart" className="relative">
              <Button
                variant="ghost"
                size="icon"
                className="w-10 h-10 relative"
              >
                <ShoppingCart className="h-5 w-5" />
                {itemCount > 0 && (
                  <motion.div
                    className="absolute -top-2 -right-2 h-5 w-5 bg-primary text-primary-foreground flex items-center justify-center text-xs rounded-full"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 500, damping: 25 }}
                  >
                    {itemCount}
                  </motion.div>
                )}
              </Button>
            </Link>

            {/* Mobile Menu Toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-white border-t border-border"
          >
            <div className="container mx-auto px-4 py-6">
              {/* Mobile Search */}
              <form onSubmit={handleSearch} className="mb-6">
                <div className="relative">
                  <Input
                    type="text"
                    placeholder="Search products"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-4 pr-12 py-2 w-full"
                  />
                  <Button
                    type="submit"
                    variant="ghost"
                    size="icon"
                    className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8"
                  >
                    <Search className="h-4 w-4" />
                  </Button>
                </div>
              </form>

              <nav className="flex flex-col space-y-4">
                <div className="space-y-3">
                  <h3 className="font-semibold text-foreground text-lg">
                    Sanitary Wares
                  </h3>
                  <div className="pl-2 space-y-3">
                    <Link
                      href="/products?category=toilets"
                      className="block text-muted-foreground hover:text-primary transition-colors py-2 text-base"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Toilets & Water Closets
                    </Link>
                    <Link
                      href="/products?category=wash-basins"
                      className="block text-muted-foreground hover:text-primary transition-colors py-2 text-base"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Wash Basins & Sinks
                    </Link>
                    <Link
                      href="/products?category=taps"
                      className="block text-muted-foreground hover:text-primary transition-colors py-2 text-base"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Faucets & Taps
                    </Link>
                    <Link
                      href="/products?category=accessories"
                      className="block text-muted-foreground hover:text-primary transition-colors py-2 text-base"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Bathroom Accessories
                    </Link>
                  </div>
                </div>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
