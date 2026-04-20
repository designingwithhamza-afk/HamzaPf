"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Instagram, Linkedin, Mail } from "lucide-react";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

// Only 3 social links as requested
const socialLinks = [
  { href: "https://linkedin.com", icon: Linkedin, label: "LinkedIn" },
  { href: "https://instagram.com", icon: Instagram, label: "Instagram" },
  { href: "mailto:hello@hamzakhan.com", icon: Mail, label: "Email" },
];

export function Footer() {
  return (
    <footer className="bg-surface border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="font-heading text-3xl font-bold tracking-tight inline-block"
              >
                <span className="text-white">HK</span>
                <span className="text-accent">.</span>
              </motion.div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Crafting Motion & Design — One Frame at a Time
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-heading text-sm font-semibold text-white tracking-wide uppercase">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-accent transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div className="space-y-4">
            <h4 className="font-heading text-sm font-semibold text-white tracking-wide uppercase">
              Connect
            </h4>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-accent hover:bg-accent/10 hover:shadow-[0_0_15px_rgba(0,212,255,0.3)] transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            &copy; 2025 Hamza Khan. All Rights Reserved.
          </p>
          <p className="text-gray-500 text-sm font-body">
            Crafting Motion & Design — One Frame at a Time
          </p>
        </div>
      </div>
    </footer>
  );
}
