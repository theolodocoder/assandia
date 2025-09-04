import { motion } from "framer-motion";
import { Droplets, Shield, Sparkles, Award } from "lucide-react";

const features = [
  {
    icon: Droplets,
    title: "Water Efficient",
    description:
      "Advanced technology that reduces water consumption by up to 40% while maintaining optimal performance.",
  },
  {
    icon: Shield,
    title: "Built to Last",
    description:
      "Premium materials and rigorous testing ensure durability that withstands daily use for decades.",
  },
  {
    icon: Sparkles,
    title: "Easy to Clean",
    description:
      "Smooth surfaces and innovative finishes resist stains and make maintenance effortless.",
  },
  {
    icon: Award,
    title: "Award Winning",
    description:
      "Recognized by industry leaders for exceptional design, quality, and environmental responsibility.",
  },
];

const ModernFeatures = () => {
  return (
    <section className="py-24 bg-gradient-section">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-light text-foreground mb-4 tracking-tight">
            Why Choose Assandia
          </h2>
          <p className="text-lg text-muted-foreground font-light max-w-2xl mx-auto">
            Experience the perfect blend of innovation, sustainability, and
            timeless design
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center group"
            >
              <div className="clean-card p-8 modern-hover h-full">
                <div className="w-16 h-16 mx-auto mb-6 bg-accent rounded-full flex items-center justify-center group-hover:bg-primary-light transition-colors duration-300">
                  <feature.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-medium text-foreground mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground font-light leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ModernFeatures;
