// app/components/Hero.tsx
"use client";

import { Leaf, Phone, Eye, EyeOff, Tractor, Grape } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useState } from "react";

const Hero = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-emerald-50 via-lime-50 to-teal-50 py-12 sm:py-14 md:py-16 lg:py-20">
      {/* UIVERSE.IO LIGHT PATTERN BACKGROUND */}
      <div
        className="absolute inset-0 pointer-events-none opacity-25"
        style={{
          background: `
            conic-gradient(from 140deg at 50% 87.5%, #0000, #ecfdf5 1deg 79deg, #0000 81deg),
            conic-gradient(from 140deg at 50% 81.25%, #0000, #d1fae5 1deg 79deg, #0000 81deg),
            conic-gradient(from 140deg at 50% 75%, #0000, #a7f3d0 1deg 79deg, #0000 81deg),
            conic-gradient(at 10% 20%, #0000 75%, #ecfdf5 0),
            repeating-conic-gradient(from 45deg, #86efac 0 25%, #6ee7b7 0 50%)
          `,
          backgroundSize: "150px 150px",
          backgroundPosition:
            "0 calc(150px / -4), 75px calc(3 * 150px / 4), 0 0, 75px 75px, 0 calc(150px / 4), 75px calc(5 * 150px / 4), calc(150px / -10) 150px, calc(9 * 150px / 10) calc(2 * 150px)",
          transform: "perspective(1200px) rotateX(16deg) scale(1.1)",
          transformOrigin: "bottom",
          filter: "brightness(1.1) contrast(1.2)",
        }}
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-emerald-100/30 via-transparent to-lime-50/20 pointer-events-none" />

      {/* Floating Orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{ rotateX: 6, rotateY: -8, translateZ: 60 }}
          transition={{ duration: 20, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
          className="absolute top-8 -left-20 w-72 h-72 bg-emerald-200/30 rounded-full blur-3xl"
          style={{ transformStyle: "preserve-3d" }}
        />
        <motion.div
          animate={{ rotateX: -8, rotateY: 10, translateZ: 80 }}
          transition={{ duration: 24, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
          className="absolute bottom-12 -right-24 w-64 h-64 bg-lime-200/25 rounded-full blur-3xl"
          style={{ transformStyle: "preserve-3d" }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 items-center">
          {/* Left: Text & CTA */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-5 lg:space-y-6 text-center lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-white/90 backdrop-blur-md text-emerald-700 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold uppercase tracking-widest border border-emerald-200 shadow-lg"
            >
              <Leaf className="w-4 h-4" />
              Trusted by 500+ Agri-Businesses
            </motion.div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-bold text-emerald-900 leading-tight">
              A Web Consortium For{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-emerald-500 to-lime-600">
                FARMER PRODUCER COMPANIES TO HAVE A COLLECTIVE VOICE
              </span>
            </h1>

            <p className="text-base sm:text-lg text-emerald-800 max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium">
              Premium seeds, advanced machinery, and digital tools — all designed to increase yield, reduce costs, and scale your operations sustainably.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start">
              <motion.div whileTap={{ scale: 0.95 }}>
                <Link
                  href="#products"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-emerald-600 to-lime-600 px-6 py-3 text-sm sm:text-base font-semibold text-white shadow-lg transition-all duration-300 hover:from-emerald-500 hover:to-lime-500 hover:shadow-xl hover:-translate-y-0.5 focus:outline-none focus:ring-4 focus:ring-emerald-300/50"
                >
                  Explore B2B Products
                  <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </motion.div>

              <motion.div whileTap={{ scale: 0.95 }}>
                <Link
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-emerald-600 bg-white px-6 py-3 text-sm sm:text-base font-semibold text-emerald-600 transition-all duration-300 hover:bg-emerald-50 hover:border-emerald-700 hover:shadow-md focus:outline-none focus:ring-4 focus:ring-emerald-200"
                >
                  <Phone className="w-5 h-5" />
                  Talk to Sales
                </Link>
              </motion.div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
              {[
                { icon: Leaf, label: "Organic Inputs" },
                { icon: Tractor, label: "Smart Machines" },
                { icon: Grape, label: "Nationwide Reach" },
                { icon: Phone, label: "24/7 Support" },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="flex flex-col items-center sm:items-start gap-1 text-center sm:text-left"
                >
                  <div className="p-2 bg-emerald-100 rounded-xl">
                    {item.icon === "tractor" ? (
                      <div className="w-6 h-6 bg-emerald-600 rounded-sm"></div>
                    ) : item.icon === "map-pin" ? (
                      <div className="w-6 h-6 bg-emerald-600 rounded-full"></div>
                    ) : (
                      <item.icon className="w-6 h-6 text-emerald-600" />
                    )}
                  </div>
                  <span className="text-xs sm:text-sm font-medium text-emerald-800">{item.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: CREAM-LIGHT LOGIN BOX */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative mt-8 lg:mt-0"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br from-amber-50 via-cream-50 to-lime-50 backdrop-blur-sm border border-emerald-100 p-6 sm:p-8 lg:p-10">
              <div className="text-center mb-6">
                <h2 className="text-2xl sm:text-3xl font-bold text-emerald-800">Welcome Back</h2>
                <p className="text-sm text-emerald-700 mt-1">Login to your FPO dashboard</p>
              </div>

              <form className="space-y-5">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-emerald-800 mb-1.5">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    placeholder="fpo@example.com"
                    className="w-full px-4 py-2.5 rounded-xl bg-white/80 border border-emerald-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100 transition-all duration-200 text-emerald-900 placeholder-emerald-500"
                  />
                </div>

                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-emerald-800 mb-1.5">Password</label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      id="password"
                      placeholder="Enter your password"
                      className="w-full px-4 py-2.5 pr-12 rounded-xl bg-white/80 border border-emerald-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100 transition-all duration-200 text-emerald-900 placeholder-emerald-500"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-emerald-600 hover:text-emerald-700 transition-colors"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="w-4 h-4 text-emerald-600 rounded focus:ring-emerald-500" />
                    <span className="text-emerald-800">Remember me</span>
                  </label>
                  <Link href="/forgot" className="text-emerald-600 hover:text-emerald-700 font-medium">
                    Forgot password?
                  </Link>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-lime-600 text-white font-semibold text-base shadow-lg hover:from-emerald-500 hover:to-lime-500 hover:shadow-xl transform transition-all duration-200 active:scale-95 focus:outline-none focus:ring-4 focus:ring-emerald-300"
                >
                  Sign In
                </button>
              </form>

              <div className="flex items-center my-5">
                <div className="flex-1 h-px bg-emerald-200"></div>
                <span className="px-3 text-xs text-emerald-700 font-medium">OR</span>
                <div className="flex-1 h-px bg-emerald-200"></div>
              </div>

              <button className="w-full py-2.5 rounded-xl border border-emerald-300 bg-emerald-50 text-emerald-700 font-medium text-sm hover:bg-emerald-100 transition-all duration-200 flex items-center justify-center gap-2">
                <Leaf className="w-5 h-5" />
                Continue with FPO SSO
              </button>

              <p className="text-center mt-5 text-sm text-emerald-800">
                Don't have an account?{" "}
                <Link href="/signup" className="font-semibold text-emerald-600 hover:text-emerald-700">
                  Sign up
                </Link>
              </p>
            </div>

            <motion.div
              initial={{ opacity: 0, rotate: -15 }}
              animate={{ opacity: 1, rotate: 0 }}
              transition={{ delay: 0.6 }}
              className="absolute -top-5 -left-5 p-2.5 bg-emerald-600 rounded-2xl shadow-xl"
            >
              <Leaf className="w-6 h-6 text-white" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, rotate: 15 }}
              animate={{ opacity: 1, rotate: 0 }}
              transition={{ delay: 0.7 }}
              className="absolute -bottom-5 -right-5 p-2.5 bg-lime-500 rounded-2xl shadow-xl"
            >
              <div className="w-6 h-6 bg-white/40 rounded-full"></div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <div
        className="absolute bottom-0 left-0 right-0 h-20 pointer-events-none"
        style={{
          background: "linear-gradient(to top, #ecfdf5 0%, rgba(236, 253, 245, 0.9) 70%, transparent 100%)",
          transform: "perspective(1200px) rotateX(20deg)",
          transformOrigin: "bottom",
        }}
      />
    </section>
  );
};

export default Hero;