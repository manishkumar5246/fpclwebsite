// components/footer.js
"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-t from-green-950 via-green-900 to-green-800 py-12 md:py-16 border-t border-green-700">
      {/* FPCL Watermark – Centered, Single, Light & Subtle */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
        aria-hidden="true"
      >
        <span
          className="text-[12rem] md:text-[16rem] font-black tracking-widest text-green-800/8 select-none"
          style={{
            textShadow: "0 0 40px rgba(21, 128, 61, 0.12)",
            opacity: 0.07,
          }}
        >
          FPCL
        </span>
      </div>

      {/* Ultra-light geometric pattern */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%231a2e05' stroke-width='0.5' stroke-opacity='0.04'%3E%3Cpath d='M40 78c20.987 0 38-17.013 38-38S60.987 2 40 2 2 19.013 2 40s17.013 38 38 38zm0-4C19.565 74 3 57.435 3 37S19.565 0 40 0s37 16.565 37 37-16.565 37-37 37z'/%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Image
                src="/logo1.jpg"
                alt="FPCL Logo"
                width={36}
                height={36}
                className="h-9 w-9 rounded-lg shadow-sm object-contain"
                priority
              />
              <span className="text-2xl font-bold text-green-100">FPCL</span>
            </div>
            <p className="text-sm text-green-200 leading-relaxed max-w-xs">
              Empowering Indian farmers with modern, sustainable agricultural solutions since 2010.
            </p>
          </div>

          {/* Products */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-green-100">
              Products
            </h3>
            <ul className="space-y-2.5 text-sm">
              {["Farming Equipment", "Seeds & Fertilizers", "Irrigation Systems", "Solar Solutions"].map(
                (item) => (
                  <li key={item}>
                    <Link
                      href="#"
                      className="text-green-300 hover:text-green-100 transition-colors duration-200 font-medium"
                    >
                      {item}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-green-100">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm">
              {["About Us", "Careers", "Blog", "Press"].map((item) => (
                <li key={item}>
                  <Link
                    href="#"
                    className="text-green-300 hover:text-green-100 transition-colors duration-200 font-medium"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-green-100">
              Legal
            </h3>
            <ul className="space-y-2.5 text-sm">
              {["Terms of Service", "Privacy Policy", "Cookie Policy"].map((item) => (
                <li key={item}>
                  <Link
                    href="#"
                    className="text-green-300 hover:text-green-100 transition-colors duration-200 font-medium"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 pt-6 border-t border-green-700 text-center">
          <p className="text-xs text-green-300">
            © {new Date().getFullYear()} <span className="font-semibold">FPCL</span>. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}