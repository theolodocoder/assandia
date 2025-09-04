"use client";

import Link from "next/link";
import Image from "next/image"; // Import the Next.js Image component
import { Button } from "@/components/ui/button";
import { products } from "@/data/products";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

// Import sections
import ModernFeatures from "@/components/sections/ModernFeatures";
import Testimonials from "@/components/sections/Testimonials";
import WhoWeAre from "@/components/sections/WhoWeAre";
import ProductCard from "@/components/product/ProductCard";

export default function HomePage() {
  const featuredProducts = products.slice(0, 3);

  return (
    <div className="min-h-screen bg-white">
      {/* Clean Modern Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-hero">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 z-10" />
          {/* Use the Next.js Image component for automatic optimization */}
          <Image
            src={"/bathroom.png"}
            alt="Premium Assandia bathroom collection"
            fill // Makes the image fill the parent container
            className="object-cover opacity-30"
            priority // Prioritize loading for this above-the-fold image
          />
        </div>

        <motion.div
          className="relative z-20 text-center px-4 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.6, -0.05, 0.01, 0.99] }}
        >
          <motion.h1
            className="text-5xl md:text-7xl lg:text-8xl font-extralight text-foreground mb-8 tracking-tight"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <span className="block mb-2">Premium</span>
            <span className="block font-light text-primary">
              Sanitary Wares
            </span>
          </motion.h1>

          <motion.p
            className="text-xl md:text-2xl mb-6 text-muted-foreground font-light leading-relaxed max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Eco-friendly, durable, and stylish solutions that redefine modern
            luxury living
          </motion.p>

          <motion.p
            className="text-lg mb-12 text-muted-foreground/80 font-light max-w-xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Discover our award-winning collection of premium bathware designed
            for the modern home
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <Button
              asChild
              size="lg"
              className="premium-button text-base px-12 py-6"
            >
              {/* Use Next.js Link with the 'href' prop */}
              <Link href="/products">
                Shop Collection
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </motion.div>
        </motion.div>
      </section>

      {/* About/Brand Story */}
      <WhoWeAre />

      {/* Product Highlights Grid */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-light text-foreground mb-4 tracking-tight">
              Featured Products
            </h2>
            <p className="text-lg text-muted-foreground font-light max-w-2xl mx-auto">
              Handpicked selections from our premium collection
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {featuredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>

          <motion.div
            className="text-center mt-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground px-10 py-6 text-base"
            >
              <Link href="/products">
                View All Products
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
      {/* Modern Features Section */}
      <ModernFeatures />

      {/* Social Proof - Testimonials */}
      <Testimonials />
    </div>
  );
}
