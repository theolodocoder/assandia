"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { Star, Quote, ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

// Your updated testimonials data with images
const testimonials = [
  {
    id: 1,
    name: "Rajesh Khanna",
    role: "Interior Designer",
    company: "Khanna Designs",
    text: "Assandia products have transformed every project I work on. The attention to detail and premium quality is unmatched in the industry.",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=256&h=256&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "Priya Sharma",
    role: "Architect",
    company: "Modern Living Architects",
    text: "I've been recommending Assandia to my clients for years. Their innovative designs perfectly complement contemporary architecture.",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=256&h=256&auto=format&fit=crop",
  },
  {
    id: 3,
    name: "Amit Patel",
    role: "Homeowner",
    company: "Mumbai",
    text: "The Assandia collection in our master bathroom has become the centerpiece of our home. Guests are always impressed by the luxury feel.",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=256&h=256&auto=format&fit=crop",
  },
  {
    id: 4,
    name: "Sunita Reddy",
    role: "Hotel Manager",
    company: "The Grand Palace Hotel",
    text: "For our luxury suites, there's no other choice. Assandia's durability and elegant finish withstand the test of time and high traffic.",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=256&h=256&auto=format&fit=crop",
  },
];

export default function Testimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [Autoplay()]);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap());
    };
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  return (
    <section className="py-32 bg-muted overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-6xl font-light text-foreground mb-6">
            What Our Clients Say
          </h2>
          <div className="w-24 h-px bg-primary mx-auto mb-6"></div>
          <p className="text-xl text-muted-foreground font-light max-w-2xl mx-auto">
            Trusted by architects, designers, and homeowners who demand
            excellence.
          </p>
        </motion.div>

        {/* Embla Carousel Slider */}
        <div className="relative">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {testimonials.map((testimonial) => (
                <div
                  className="flex-shrink-0 w-full md:w-1/2 lg:w-1/3 p-4"
                  key={testimonial.id}
                >
                  <div className="bg-background p-8 shadow-card h-full flex flex-col transition-all duration-300">
                    <div className="mb-6 flex justify-between items-center">
                      <Quote className="h-8 w-8 text-primary/30" />
                      <div className="flex">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star
                            key={i}
                            className="h-4 w-4 text-primary fill-primary"
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-muted-foreground font-light leading-relaxed mb-8 flex-grow">
                      "{testimonial.text}"
                    </p>
                    <div className="flex items-center gap-4 border-t border-border pt-6">
                      <Image
                        src={testimonial.image}
                        alt={testimonial.name}
                        width={56}
                        height={56}
                        className="rounded-full object-cover"
                      />
                      <div>
                        <h4 className="font-light text-foreground mb-1">
                          {testimonial.name}
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          {testimonial.role},{" "}
                          <span className="text-primary font-light">
                            {testimonial.company}
                          </span>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Slider Navigation */}
          <div className="absolute top-1/2 -translate-y-1/2 flex justify-between w-full px-0 md:-px-8">
            <Button
              variant="outline"
              size="icon"
              onClick={scrollPrev}
              className="rounded-full h-12 w-12 shadow-md bg-background hover:bg-muted -ml-6"
            >
              <ArrowLeft className="h-6 w-6" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={scrollNext}
              className="rounded-full h-12 w-12 shadow-md bg-background hover:bg-muted -mr-6"
            >
              <ArrowRight className="h-6 w-6" />
            </Button>
          </div>
        </div>

        {/* Trust Indicators remain the same */}
        <motion.div
          className="mt-20 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
        >
          {/* ... your existing trust indicators JSX ... */}
        </motion.div>
      </div>
    </section>
  );
}
