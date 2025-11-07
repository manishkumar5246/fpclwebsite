"use client"

import React, { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin, ChevronLeft, ChevronRight } from 'lucide-react'

const FPOSection = () => {
  const fpos = [
    { name: "ISLAND FARMER PRODUCER COMPANY LIMITED", state: "Jammu and Kashmir", district: "Jammu", block: "Mandal Phallain" },
    { name: "SARTHALIBANI FARMER PRODUCER COMPANY LIMITED", state: "Jammu and Kashmir", district: "Kathua", block: "Bani" },
    { name: "REHIANSAMBA FARMER PRODUCER COMPANY LIMITED", state: "Jammu and Kashmir", district: "Samba", block: "Samba" },
    { name: "MRIGANK FARMER PRODUCER COMPANY LIMITED", state: "Uttar Pradesh", district: "Kanpur Nagar", block: "Bhitargaon" },
    { name: "UDEERNAH AGRO PRODUCER COMPANY LIMITED", state: "Uttar Pradesh", district: "Kanpur Nagar", block: "Vidhunu" },
    { name: "PULKETU FARMER PRODUCER COMPANY LIMITED", state: "Uttar Pradesh", district: "Kanpur Nagar", block: "Patara" },
    { name: "JANNITI FARMER PRODUCER COMPANY LIMITED", state: "Uttar Pradesh", district: "Kanpur Dehat", block: "Sandalpur" },
    { name: "UZZAL AGRO FED FARMER PRODUCER COMPANY LIMITED", state: "Assam", district: "Dhubri", block: "Debitola" },
    { name: "ENAJARI AGRO FED FARMER PRODUCER COMPANY LIMITED", state: "Assam", district: "Dhubri", block: "Gauripur" },
    { name: "ASSAM SILCHAR DAIRY FED FARMER PRODUCER COMPANY LIMITED", state: "Assam", district: "Cachar", block: "Silchar" },
  ]

  const [currentIndex, setCurrentIndex] = useState(0)
  const autoScrollRef = useRef(null)
  const visibleItems = 3
  const extendedFPOs = [...fpos, ...fpos.slice(0, visibleItems)]

  useEffect(() => {
    autoScrollRef.current = setInterval(() => {
      setCurrentIndex((prev) => {
        const next = prev + 1
        if (next >= fpos.length) {
          return 0
        }
        return next
      })
    }, 5000)

    return () => {
      if (autoScrollRef.current) clearInterval(autoScrollRef.current)
    }
  }, [fpos.length])

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + fpos.length) % fpos.length)
  }

  const handleNext = () => {
    setCurrentIndex((prev) => {
      const next = prev + 1
      if (next >= fpos.length) {
        return 0
      }
      return next
    })
  }

  return (
    <section className="py-32 bg-gradient-to-b from-green-900 to-green-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-extrabold text-white tracking-tight">
            Empowering Agricultural Excellence
          </h2>
          <p className="mt-6 text-xl text-green-100 max-w-3xl mx-auto leading-relaxed">
            Join forces with India's premier Farmer Producer Organizations to foster sustainable growth and innovation in agriculture.
          </p>
        </motion.div>

        <div className="relative">
          <button
            onClick={handlePrev}
            className="absolute left-0 top-1/2 z-10 -translate-y-1/2 bg-white p-4 rounded-full shadow-lg hover:bg-gray-100 transition-all hover:scale-105"
          >
            <ChevronLeft className="h-7 w-7 text-gray-700" />
          </button>
          <button
            onClick={handleNext}
            className="absolute right-0 top-1/2 z-10 -translate-y-1/2 bg-white p-4 rounded-full shadow-lg hover:bg-gray-100 transition-all hover:scale-105"
          >
            <ChevronRight className="h-7 w-7 text-gray-700" />
          </button>

          <div className="overflow-hidden">
            <motion.div
              className="flex gap-8"
              animate={{ x: `-${(currentIndex % fpos.length) * (100 / visibleItems)}%` }}
              transition={{ duration: 0.8, ease: 'easeInOut' }}
            >
              {extendedFPOs.map((fpo, i) => (
                <motion.div
                  key={`${fpo.name}-${i}`}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6 }}
                  className="flex-1 min-w-[22rem] bg-white border border-gray-100 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all hover:-translate-y-2"
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div className="bg-green-100 p-2 rounded-full">
                      <MapPin className="h-6 w-6 text-green-700" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 line-clamp-2">{fpo.name}</h3>
                  </div>
                  <div className="space-y-3 text-gray-600 text-base">
                    <p><span className="font-semibold text-gray-800">State:</span> {fpo.state}</p>
                    <p><span className="font-semibold text-gray-800">District:</span> {fpo.district}</p>
                    <p><span className="font-semibold text-gray-800">Block:</span> {fpo.block}</p>
                  </div>
                  <button className="mt-6 w-full bg-green-700 text-white text-base font-semibold py-3 rounded-lg hover:bg-green-800 transition-all hover:scale-105">
                    Connect Now
                  </button>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        <div className="mt-16 text-center">
          <a
            href="/catalog"
            className="inline-flex items-center px-8 py-4 bg-white text-green-800 text-lg font-semibold rounded-full shadow-lg hover:bg-green-100 transition-all hover:scale-105"
          >
            Explore All FPO Members
            <ChevronRight className="ml-3 h-6 w-6" />
          </a>
        </div>
      </div>
    </section>
  )
}

export default FPOSection