"use client";

import React from "react";
import { motion } from "framer-motion";
import { Leaf, Shield, Users, MapPin, DollarSign, BookOpen, ArrowRight } from "lucide-react";
import Link from "next/link";

const Featured = () => {
  const features = [
    {
      title: "Uncompromising Quality",
      description:
        "Our products undergo stringent testing to ensure unmatched durability and performance tailored for Indian farming conditions.",
      icon: <Shield className="h-6 w-6 text-green-600" />,
    },
    {
      title: "Expert Guidance",
      description:
        "Our agricultural specialists offer tailored consultations to optimize your farming operations and boost productivity.",
      icon: <Users className="h-6 w-6 text-green-600" />,
    },
    {
      title: "Pan-India Reach",
      description:
        "With service centers nationwide, we provide swift maintenance and support to keep your operations running smoothly.",
      icon: <MapPin className="h-6 w-6 text-green-600" />,
    },
    {
      title: "Competitive Pricing",
      description:
        "Direct manufacturer partnerships enable us to deliver premium products at prices that maximize your ROI.",
      icon: <DollarSign className="h-6 w-6 text-green-600" />,
    },
    {
      title: "Skill Development",
      description:
        "Comprehensive training programs on equipment and modern techniques empower your team for peak efficiency.",
      icon: <BookOpen className="h-6 w-6 text-green-600" />,
    },
    {
      title: "Flexible Financing",
      description:
        "Customized payment plans and subsidy assistance make advanced farming solutions accessible to all.",
      icon: <Leaf className="h-6 w-6 text-green-600" />,
    },
  ];

  return (
    <section className="relative bg-gradient-to-b from-emerald-50 via-lime-50 to-teal-50 py-20 md:py-32 overflow-hidden">
      {/* Subtle Animated Pattern Background */}
      <div
        className="absolute inset-0 opacity-15 pointer-events-none"
        style={{
          background: `
            conic-gradient(from 140deg at 50% 87.5%, #0000, #d1fae5 1deg 79deg, #0000 81deg),
            conic-gradient(from 140deg at 50% 81.25%, #0000, #a7f3d0 1deg 79deg, #0000 81deg),
            conic-gradient(from 140deg at 50% 75%, #0000, #86efac 1deg 79deg, #0000 81deg),
            repeating-conic-gradient(from 45deg, #86efac 0 25%, #6ee7b7 0 50%)
          `,
          backgroundSize: "140px 140px",
          backgroundPosition: "0 calc(140px / -4), 70px calc(3 * 140px / 4), 0 0, 70px 70px",
          transform: "perspective(1100px) rotateX(14deg) scale(1.12)",
          transformOrigin: "bottom",
        }}
      />

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl font-extrabold tracking-tight text-emerald-900 sm:text-5xl md:text-6xl">
            Why Partner with FPCL
          </h2>
          <p className="mx-auto mt-4 max-w-[800px] text-lg text-emerald-700 md:text-xl font-medium">
            Empowering Indian farmers with innovative B2B agricultural solutions for sustainable growth and success.
          </p>
        </motion.div>

        {/* Feature Cards */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-16">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="group relative rounded-2xl border bg-white/95 backdrop-blur-sm p-8 shadow-xl transition-all duration-300 hover:shadow-2xl hover:border-emerald-300"
            >
              <div className="absolute top-0 left-1/2 h-2 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-emerald-500 to-lime-500 shadow-md"></div>
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100/80 group-hover:bg-emerald-200 transition-colors">
                {feature.icon}
              </div>
              <h3 className="mb-3 text-xl font-bold text-emerald-900 group-hover:text-emerald-800 transition-colors">
                {feature.title}
              </h3>
              <p className="text-emerald-700 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        {/* CENTRAL GREEN CTA BUTTON */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="flex justify-center"
        >
          <Link
            href="https://fpoconnect.org"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-gradient-to-r from-emerald-600 to-lime-600 px-10 py-5 text-lg font-bold text-white shadow-2xl transition-all duration-300 hover:shadow-3xl hover:-translate-y-1 focus:outline-none focus:ring-4 focus:ring-emerald-400/50"
          >
            {/* Shine Effect */}
            <span className="absolute inset-0 w-full h-full bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-700 translate-x-[-100%] group-hover:translate-x-[100%] skew-x-12" />
            
            <Leaf className="w-6 h-6 mr-3 transition-transform group-hover:scale-110" />
            Explore FPO Connect
            <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>

      {/* Bottom Fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{
          background: "linear-gradient(to top, #ecfdf5 0%, rgba(236, 253, 245, 0.9) 70%, transparent 100%)",
          transform: "perspective(1100px) rotateX(20deg)",
          transformOrigin: "bottom",
        }}
      />
    </section>
  );
};

export default Featured;