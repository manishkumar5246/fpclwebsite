// components/header.js
"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Leaf } from "lucide-react";
import Image from "next/image"; // ← Use Next.js Image for optimization

const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-gradient-to-r from-emerald-50/95 via-lime-50/95 to-teal-50/95 backdrop-blur-xl supports-[backdrop-filter]:bg-gradient-to-r supports-[backdrop-filter]:from-emerald-50/80 supports-[backdrop-filter]:via-lime-50/80 supports-[backdrop-filter]:to-teal-50/80 shadow-lg">
      {/* Subtle Animated Pattern Overlay */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          background: `
            conic-gradient(from 140deg at 50% 87.5%, #0000, #d1fae5 1deg 79deg, #0000 81deg),
            conic-gradient(from 140deg at 50% 81.25%, #0000, #a7f3d0 1deg 79deg, #0000 81deg),
            conic-gradient(from 140deg at 50% 75%, #0000, #86efac 1deg 79deg, #0000 81deg),
            repeating-conic-gradient(from 45deg, #86efac 0 25%, #6ee7b7 0 50%)
          `,
          backgroundSize: "120px 120px",
          backgroundPosition: "0 calc(120px / -4), 60px calc(3 * 120px / 4), 0 0, 60px 60px",
          transform: "perspective(1000px) rotateX(12deg) scale(1.1)",
          transformOrigin: "bottom",
        }}
      />

      <div className="relative px-4 sm:px-6 lg:px-8 xl:container mx-auto flex h-16 items-center justify-between">
        {/* Logo + Brand */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3"
        >
          <div className="relative">
            {/* Use Next.js Image */}
            <Image
              src="/logo1.jpg"
              alt="FPCL Logo"
              width={44}
              height={44}
              className="h-9 w-9 sm:h-11 sm:w-11 rounded-full shadow-md border border-emerald-200 p-1 bg-white object-contain"
              priority // Loads fast on header
            />
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-1 rounded-full bg-gradient-to-r from-emerald-400 to-lime-400 opacity-30 blur-md"
            />
          </div>
          <div className="flex flex-col">
            <span className="text-xl sm:text-2xl font-black text-emerald-800 tracking-tight">
              FPCL
            </span>
            <span className="text-[10px] sm:text-xs font-medium text-emerald-600 uppercase tracking-widest">
              Farmer Producer Collective
            </span>
          </div>
        </motion.div>

        {/* CTA Button - Directory */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Link
            href="#contact"
            className="group relative inline-flex h-11 items-center justify-center overflow-hidden rounded-full bg-gradient-to-r from-emerald-600 to-lime-600 px-6 py-3 text-sm font-bold text-white shadow-xl transition-all duration-300 hover:shadow-2xl hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-400/50"
          >
            {/* Animated Shine */}
            <span className="absolute inset-0 w-full h-full bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-500 translate-x-[-100%] group-hover:translate-x-[100%] skew-x-12" />
            
            <Leaf className="w-4 h-4 mr-2 transition-transform group-hover:translate-x-1" />
            Directory
          </Link>
        </motion.div>
      </div>

      {/* Bottom Glow */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-300 to-transparent opacity-50" />
    </header>
  );
};

export default Header;