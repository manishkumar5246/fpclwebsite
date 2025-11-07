"use client"

import React, { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Tractor, Leaf, Droplet, Sun } from 'lucide-react'

const Counter = () => {
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  // Detect when section is in view
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.3 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

  const counterVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, delay: i * 0.15 },
    }),
  }

  const numberVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 2.5, type: 'spring', stiffness: 50, damping: 20 },
    },
  }

  const stats = [
    {
      number: 1000,
      suffix: '+',
      title: 'Farmers Empowered',
      description: 'Supporting agricultural businesses across India.',
      icon: <Tractor className="h-8 w-8 sm:h-10 sm:w-10 text-green-600" />,
      bgColor: 'bg-white',
      numberColor: 'text-green-600',
    },
    {
      number: 50,
      suffix: 'K+',
      title: 'Hectares Cultivated',
      description: 'High-yield solutions for vast farmlands.',
      icon: <Leaf className="h-8 w-8 sm:h-10 sm:w-10 text-white" />,
      bgColor: 'bg-green-600',
      numberColor: 'text-white',
    },
    {
      number: 200,
      suffix: '+',
      title: 'Irrigation Systems',
      description: 'Water-efficient solutions for sustainable farming.',
      icon: <Droplet className="h-8 w-8 sm:h-10 sm:w-10 text-white" />,
      bgColor: 'bg-green-600',
      numberColor: 'text-white',
    },
    {
      number: 500,
      suffix: '+',
      title: 'Solar Installations',
      description: 'Renewable energy for eco-friendly operations.',
      icon: <Sun className="h-8 w-8 sm:h-10 sm:w-10 text-green-600" />,
      bgColor: 'bg-white',
      numberColor: 'text-green-600',
    },
  ]

  const [counters, setCounters] = useState(stats.map(() => 0))

  useEffect(() => {
    if (!isVisible) return

    const intervals = stats.map((stat, index) => {
      const target = stat.number
      const duration = 2500
      const increment = target / (duration / 16)
      let current = 0

      const interval = setInterval(() => {
        current += increment
        if (current >= target) {
          current = target
          clearInterval(interval)
        }
        setCounters((prev) => {
          const newCounters = [...prev]
          newCounters[index] = Math.round(current)
          return newCounters
        })
      }, 16)

      return interval
    })

    return () => intervals.forEach(clearInterval)
  }, [isVisible])

  return (
    <section className="bg-green-800 relative overflow-hidden py-12 sm:py-16">
      {/* Top Wave */}
      <div className="absolute top-0 left-0 w-full">
        <svg viewBox="0 0 1925 150" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M0.0021713 0L0.000976562 150.003L1925 0H0.0021713Z"
            fill="#16a34a"
          />
        </svg>
      </div>

      <main
        className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8"
        ref={ref}
      >
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-center justify-between">
          {/* Left Content */}
          <motion.div
            className="flex-1 max-w-lg text-center lg:text-left"
            initial={{ opacity: 0, x: -50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <p className="text-lg sm:text-xl text-green-300 font-medium">
              Partner with us to revolutionize Indian agriculture.
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
              Sustainable Growth for Agri-Businesses
            </h2>
            <a
              href="https://fpoconnect.org/#eco-tourism"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex mt-6 w-full sm:w-auto max-w-[280px] mx-auto lg:mx-0 items-center justify-between rounded-full bg-white py-3 px-5 sm:px-6 text-sm sm:text-base font-bold text-green-800 hover:bg-green-50 transition-all shadow-lg hover:shadow-xl"
              aria-label="Get started with FPO Connect - Contact Us"
            >
              <span>Get Started</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="#15803d"
                className="w-5 h-5 ml-2"
                viewBox="0 0 330 330"
              >
                <path d="M15,180h263.787l-49.394,49.394c-5.858,5.857-5.858,15.355,0,21.213C232.322,253.535,236.161,255,240,255 s7.678-1.465,10.606-4.394l75-75c5.858-5.857,5.858-15.355,0-21.213l-75-75c-5.857-5.857-15.355-5.857-21.213,0 c-5.858,5.857-5.858,15.355,0,21.213L278.787,150H15c-8.284,0-15,6.716-15,15S6.716,180,15,180z" />
              </svg>
            </a>
          </motion.div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:gap-6 w-full lg:w-auto">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className={`${stat.bgColor} rounded-2xl sm:rounded-3xl p-4 sm:p-5 flex flex-col items-start shadow-md`}
                variants={counterVariants}
                initial="hidden"
                animate={isVisible ? 'visible' : 'hidden'}
                custom={index}
              >
                {stat.icon}
                <div className="mt-2">
                  <motion.div
                    className={`text-4xl sm:text-5xl font-bold ${stat.numberColor} leading-tight`}
                    variants={numberVariants}
                    initial="hidden"
                    animate={isVisible ? 'visible' : 'hidden'}
                  >
                    {counters[index]}
                    <span className={stat.bgColor === 'bg-white' ? 'text-green-600' : 'text-white'}>
                      {stat.suffix}
                    </span>
                  </motion.div>
                  <p className="mt-1">
                    <span className="text-base sm:text-lg font-bold text-gray-900 block">{stat.title}</span>
                    <span className="text-xs sm:text-sm font-light text-gray-600 block mt-1">{stat.description}</span>
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </main>

      {/* Bottom Wave */}
      <div className="rotate-180 mt-12 sm:mt-16">
        <svg viewBox="0 0 1925 150" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M0.0021713 0L0.000976562 150.003L1925 0H0.0021713Z"
            fill="#16a34a"
          />
        </svg>
      </div>
    </section>
  )
}

export default Counter