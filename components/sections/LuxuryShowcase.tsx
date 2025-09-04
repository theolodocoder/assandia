import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

// Import your existing category images
import categoryToilets from "@/assets/category-toilets.jpg";
import categoryBasins from "@/assets/category-basins.jpg";
import categoryTaps from "@/assets/category-taps.jpg";
import Link from "next/link";

const LuxuryShowcase = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 50]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -75]);

  const showcaseItems = [
    {
      id: 1,
      title: "Premium Toilets",
      subtitle: "Sophistication Redefined",
      description:
        "Experience luxury in every detail with our award-winning toilet collection.",
      image: categoryToilets,
      transform: y1,
    },
    {
      id: 2,
      title: "Designer Wash Basins",
      subtitle: "Artistry Meets Function",
      description:
        "Sculptural basins that transform your bathroom into a work of art.",
      image: categoryBasins,
      transform: y2,
    },
    {
      id: 3,
      title: "Luxury Taps",
      subtitle: "Engineering Excellence",
      description:
        "Precision-crafted faucets that blend innovative technology with timeless design.",
      image: categoryTaps,
      transform: y3,
    },
  ];

  return (
    <section ref={containerRef} className="py-32 bg-black overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-6xl font-light text-white mb-6">
            Luxury Collection Showcase
          </h2>
          <div className="w-24 h-px bg-white mx-auto mb-6"></div>
          <p className="text-xl text-white/80 font-light max-w-3xl mx-auto">
            Discover masterpieces that define modern luxury living through
            innovative design and superior craftsmanship
          </p>
        </motion.div>

        <div className="space-y-32">
          {showcaseItems.map((item, index) => (
            <motion.div
              key={item.id}
              className={`grid lg:grid-cols-2 gap-16 items-center ${
                index % 2 === 1 ? "lg:grid-flow-col-dense" : ""
              }`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              {/* Content */}
              <div
                className={`${
                  index % 2 === 1 ? "lg:col-start-2" : ""
                } space-y-8`}
              >
                <motion.div
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  viewport={{ once: true }}
                >
                  <h3 className="text-3xl md:text-4xl font-light text-white mb-4">
                    {item.title}
                  </h3>
                  <p className="text-xl text-white/60 mb-6 font-light">
                    {item.subtitle}
                  </p>
                  <p className="text-lg text-white/80 font-light leading-relaxed mb-8">
                    {item.description}
                  </p>
                  <Button
                    asChild
                    size="lg"
                    className="premium-button px-8 py-4"
                  >
                    <Link href="/products">
                      Explore Collection
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                </motion.div>
              </div>

              {/* Image */}
              <motion.div
                className={`${
                  index % 2 === 1 ? "lg:col-start-1" : ""
                } relative group`}
                style={{ y: item.transform }}
              >
                <div className="relative overflow-hidden aspect-[4/3] shadow-luxury">
                  <motion.img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    whileHover={{ scale: 1.05 }}
                  />
                  <div className="absolute inset-0 bg-gradient-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Floating overlay text */}
                  <motion.div
                    className="absolute bottom-8 left-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    initial={{ y: 20 }}
                    whileHover={{ y: 0 }}
                  >
                    <h4 className="text-2xl font-light mb-2">{item.title}</h4>
                    <p className="text-white/80 font-light">{item.subtitle}</p>
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LuxuryShowcase;
