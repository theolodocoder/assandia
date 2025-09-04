"use client";
import {
  Facebook,
  Instagram,
  Linkedin,
  Phone,
  Mail,
  MessageCircle,
  HelpCircle,
  MapPin,
} from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

const TopBar = () => {
  return (
    <motion.div
      className="fixed top-0 w-full z-50 bg-black border-b border-white/10 py-2 text-sm"
      initial={{ y: -50 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Contact Info */}
          <div className="hidden md:flex items-center space-x-6 text-white/80">
            <a
              href="tel:+91-9876543210"
              className="flex items-center space-x-2 hover:text-white transition-colors duration-300"
            >
              <Phone className="h-3 w-3" />
              <span>+91 98765 43210</span>
            </a>
            <a
              href="mailto:info@assandia.com"
              className="flex items-center space-x-2 hover:text-white transition-colors duration-300"
            >
              <Mail className="h-3 w-3" />
              <span>info@assandia.com</span>
            </a>
          </div>

          {/* Right Side - Social & Links */}
          <div className="flex items-center space-x-4">
            {/* Quick Links */}
            <div className="hidden lg:flex items-center space-x-4 text-white/60">
              <Link
                href="/help"
                className="hover:text-white transition-colors duration-300 flex items-center space-x-1"
              >
                <HelpCircle className="h-3 w-3" />
                <span>Help</span>
              </Link>
              <Link
                href="/dealers"
                className="hover:text-white transition-colors duration-300 flex items-center space-x-1"
              >
                <MapPin className="h-3 w-3" />
                <span>Find Dealers</span>
              </Link>
            </div>

            {/* Social Media Icons */}
            <div className="flex items-center space-x-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-6 h-6 border border-white/20 text-white/80 flex items-center justify-center hover:border-white hover:text-white hover:bg-white/10 transition-all duration-300"
              >
                <Facebook className="h-3 w-3" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-6 h-6 border border-white/20 text-white/80 flex items-center justify-center hover:border-white hover:text-white hover:bg-white/10 transition-all duration-300"
              >
                <Instagram className="h-3 w-3" />
              </a>
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="w-6 h-6 border border-white/20 text-white/80 flex items-center justify-center hover:border-white hover:text-white hover:bg-white/10 transition-all duration-300"
              >
                <MessageCircle className="h-3 w-3" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-6 h-6 border border-white/20 text-white/80 flex items-center justify-center hover:border-white hover:text-white hover:bg-white/10 transition-all duration-300"
              >
                <Linkedin className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default TopBar;
