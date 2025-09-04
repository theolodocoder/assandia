import { motion } from "framer-motion";
import { Award, Shield, Star, Clock } from "lucide-react";

const WhoWeAre = () => {
  const features = [
    {
      icon: Award,
      title: "Award-Winning Design",
      description:
        "Internationally recognized for excellence in sanitary ware innovation",
    },
    {
      icon: Shield,
      title: "Premium Quality",
      description:
        "Each product undergoes rigorous quality testing to ensure perfection",
    },
    {
      icon: Star,
      title: "Expert Craftsmanship",
      description: "Handcrafted by skilled artisans using the finest materials",
    },
    {
      icon: Clock,
      title: "30+ Years Legacy",
      description:
        "Three decades of trust and excellence in luxury sanitary wares",
    },
  ];

  return (
    <section className="py-32 bg-gradient-luxury">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.h2
              className="text-4xl md:text-6xl font-light text-foreground mb-8"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              Who We Are
            </motion.h2>
            <div className="w-24 h-px bg-primary mb-8"></div>

            <motion.p
              className="text-xl text-muted-foreground font-light leading-relaxed mb-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              Assandia represents the pinnacle of luxury sanitary ware design.
              Founded with a vision to transform everyday spaces into
              extraordinary experiences, we craft each product with unwavering
              attention to detail and premium materials.
            </motion.p>

            <motion.p
              className="text-lg text-muted-foreground font-light leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              viewport={{ once: true }}
            >
              Our commitment to excellence has made us a trusted name among
              architects, designers, and discerning homeowners who demand
              nothing but the best.
            </motion.p>
          </motion.div>

          {/* Right Features Grid */}
          <motion.div
            className="grid md:grid-cols-2 gap-8"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 + 0.4 }}
                viewport={{ once: true }}
                className="group text-center p-6"
              >
                <div className="w-16 h-16 mx-auto mb-4 bg-background flex items-center justify-center group-hover:shadow-glow transition-all duration-500 border border-border">
                  <feature.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-lg font-light mb-2 text-foreground">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground font-light leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhoWeAre;
