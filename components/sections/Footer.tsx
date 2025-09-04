"use client";
import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  Award,
  Shield,
  Truck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-pattern"></div>
      </div>

      <div className="relative z-10">
        {/* Newsletter Section */}
        <div className="border-b border-white/10 py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h3 className="text-3xl font-light text-white mb-4">
                Stay Updated
              </h3>
              <p className="text-white/70 text-lg mb-8">
                Get the latest updates on premium sanitary wares and exclusive
                offers
              </p>
              <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-primary"
                />
                <Button className="bg-primary hover:bg-primary-hover text-primary-foreground px-8">
                  Subscribe
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-5 md:grid-cols-3 gap-8">
              {/* Brand Section */}
              <div className="lg:col-span-2">
                <h3 className="text-3xl font-light text-white mb-6 tracking-wide">
                  ASSANDIA
                </h3>
                <p className="text-white/80 font-light leading-relaxed mb-8 text-lg">
                  Crafting premium sanitary wares that transform ordinary spaces
                  into extraordinary experiences. Where luxury meets
                  functionality in perfect harmony.
                </p>

                {/* Trust Indicators */}
                <div className="grid grid-cols-3 gap-4 mb-8">
                  <div className="text-center p-4 bg-white/5 rounded-lg backdrop-blur-sm">
                    <Award className="h-6 w-6 text-primary mx-auto mb-2" />
                    <p className="text-white/90 text-sm font-medium">
                      Premium Quality
                    </p>
                  </div>
                  <div className="text-center p-4 bg-white/5 rounded-lg backdrop-blur-sm">
                    <Shield className="h-6 w-6 text-primary mx-auto mb-2" />
                    <p className="text-white/90 text-sm font-medium">
                      2 Year Warranty
                    </p>
                  </div>
                  <div className="text-center p-4 bg-white/5 rounded-lg backdrop-blur-sm">
                    <Truck className="h-6 w-6 text-primary mx-auto mb-2" />
                    <p className="text-white/90 text-sm font-medium">
                      Free Delivery
                    </p>
                  </div>
                </div>

                {/* Social Links */}
                <div className="flex space-x-4">
                  <a
                    href="#"
                    className="w-12 h-12 bg-white/10 hover:bg-primary/20 rounded-full flex items-center justify-center transition-all duration-300 group"
                  >
                    <Facebook className="h-5 w-5 text-white/80 group-hover:text-primary transition-colors" />
                  </a>
                  <a
                    href="#"
                    className="w-12 h-12 bg-white/10 hover:bg-primary/20 rounded-full flex items-center justify-center transition-all duration-300 group"
                  >
                    <Instagram className="h-5 w-5 text-white/80 group-hover:text-primary transition-colors" />
                  </a>
                  <a
                    href="#"
                    className="w-12 h-12 bg-white/10 hover:bg-primary/20 rounded-full flex items-center justify-center transition-all duration-300 group"
                  >
                    <Twitter className="h-5 w-5 text-white/80 group-hover:text-primary transition-colors" />
                  </a>
                  <a
                    href="#"
                    className="w-12 h-12 bg-white/10 hover:bg-primary/20 rounded-full flex items-center justify-center transition-all duration-300 group"
                  >
                    <Linkedin className="h-5 w-5 text-white/80 group-hover:text-primary transition-colors" />
                  </a>
                </div>
              </div>

              {/* Sanitary Wares */}
              <div>
                <h4 className="text-lg font-semibold text-white mb-6">
                  Sanitary Wares
                </h4>
                <ul className="space-y-3">
                  <li>
                    <Link
                      href="/products?category=toilets"
                      className="text-white/70 hover:text-primary transition-colors duration-300 hover:pl-2"
                    >
                      Toilets & Water Closets
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/products?category=wash-basins"
                      className="text-white/70 hover:text-primary transition-colors duration-300 hover:pl-2"
                    >
                      Wash Basins & Sinks
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/products?category=taps"
                      className="text-white/70 hover:text-primary transition-colors duration-300 hover:pl-2"
                    >
                      Faucets & Taps
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/products?category=accessories"
                      className="text-white/70 hover:text-primary transition-colors duration-300 hover:pl-2"
                    >
                      Bathroom Accessories
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Quick Links */}
              <div>
                <h4 className="text-lg font-semibold text-white mb-6">
                  Quick Links
                </h4>
                <ul className="space-y-3">
                  <li>
                    <Link
                      href="/"
                      className="text-white/70 hover:text-primary transition-colors duration-300 hover:pl-2"
                    >
                      Home
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/products"
                      className="text-white/70 hover:text-primary transition-colors duration-300 hover:pl-2"
                    >
                      All Products
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/find-dealers"
                      className="text-white/70 hover:text-primary transition-colors duration-300 hover:pl-2"
                    >
                      Find Dealers
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/help"
                      className="text-white/70 hover:text-primary transition-colors duration-300 hover:pl-2"
                    >
                      Support Center
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/contact"
                      className="text-white/70 hover:text-primary transition-colors duration-300 hover:pl-2"
                    >
                      Contact Us
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Contact Info */}
              <div>
                <h4 className="text-lg font-semibold text-white mb-6">
                  Get in Touch
                </h4>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-white/70 text-sm leading-relaxed">
                      123 Business District,
                      <br />
                      Mumbai, Maharashtra 400001
                      <br />
                      India
                    </span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Phone className="h-5 w-5 text-primary flex-shrink-0" />
                    <span className="text-white/70 text-sm">
                      +91 98765 43210
                    </span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Mail className="h-5 w-5 text-primary flex-shrink-0" />
                    <span className="text-white/70 text-sm">
                      info@assandia.com
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 py-8">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <p className="text-white/60 text-sm">
                © 2024 Assandia. All rights reserved. | Premium Sanitary Wares
                Manufacturing
              </p>
              <div className="flex space-x-6 text-sm">
                <Link
                  href="/privacy"
                  className="text-white/60 hover:text-primary transition-colors"
                >
                  Privacy Policy
                </Link>
                <Link
                  href="/terms"
                  className="text-white/60 hover:text-primary transition-colors"
                >
                  Terms of Service
                </Link>
                <Link
                  href="/warranty"
                  className="text-white/60 hover:text-primary transition-colors"
                >
                  Warranty
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
