import { motion } from "framer-motion";
import { Truck, Shield, Users, Wrench, Clock, Award } from "lucide-react";

const WhyChooseUs = () => {
  const reasons = [
    {
      icon: Award,
      title: "Premium Quality",
      description:
        "Certified materials and rigorous quality testing ensure lasting excellence",
    },
    {
      icon: Truck,
      title: "Fast Delivery",
      description:
        "Express shipping across India with careful handling and secure packaging",
    },
    {
      icon: Users,
      title: "Trusted by Professionals",
      description:
        "Preferred choice of architects and interior designers nationwide",
    },
    {
      icon: Wrench,
      title: "Expert Installation",
      description:
        "Professional installation services by certified technicians",
    },
    {
      icon: Clock,
      title: "Lifetime Support",
      description:
        "Comprehensive warranty and dedicated customer service for peace of mind",
    },
    {
      icon: Shield,
      title: "Quality Assurance",
      description:
        "ISO certified manufacturing with international quality standards",
    },
  ];

  return (
    <section className="py-32 bg-black">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-6xl font-light text-white mb-6">
            Why Choose Assandia
          </h2>
          <div className="w-24 h-px bg-white mx-auto mb-6"></div>
          <p className="text-xl text-white/80 font-light max-w-2xl mx-auto">
            Experience the difference that comes with uncompromising quality and
            exceptional service
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group text-center"
            >
              <motion.div
                className="w-20 h-20 mx-auto mb-6 bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-all duration-500 border border-white/20"
                whileHover={{ scale: 1.05 }}
              >
                <reason.icon className="h-10 w-10 text-white" />
              </motion.div>

              <h3 className="text-xl font-light mb-4 text-white group-hover:text-white/80 transition-colors duration-300">
                {reason.title}
              </h3>

              <p className="text-white/70 font-light leading-relaxed">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          className="mt-20 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="bg-white/5 p-12 max-w-4xl mx-auto border border-white/20">
            <h3 className="text-2xl md:text-3xl font-light text-white mb-4">
              Ready to Transform Your Space?
            </h3>
            <p className="text-lg text-white/80 font-light mb-8 max-w-2xl mx-auto">
              Join thousands of satisfied customers who have chosen Assandia for
              their luxury bathroom needs. Experience the perfect blend of
              innovation, quality, and elegance.
            </p>
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center"
              whileHover={{ scale: 1.02 }}
            >
              <button className="premium-button px-8 py-4 text-lg">
                Get Free Consultation
              </button>
              <button className="border border-white text-white hover:bg-white hover:text-black transition-all duration-300 px-8 py-4 text-lg font-light">
                Download Catalog
              </button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
