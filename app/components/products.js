// import React, { useState } from 'react'
// import Link from 'next/link'
// import { motion } from 'framer-motion'
// import { Tractor, Leaf, Droplet, Sun, ChevronRight } from 'lucide-react'

// const Products = () => {
//   const [activeCategory, setActiveCategory] = useState('All Products')

//   const categories = [
//     { title: 'Farming Equipment', icon: Tractor, description: 'Modern tractors, harvesters, and implements' },
//     { title: 'Seeds & Fertilizers', icon: Leaf, description: 'High-yield seeds and organic fertilizers' },
//     { title: 'Irrigation Systems', icon: Droplet, description: 'Water-efficient drip and sprinkler systems' },
//     { title: 'Solar Solutions', icon: Sun, description: 'Renewable energy for farm operations' },
//   ]

//   const products = [
//     {
//       name: 'Premium Tractor X500',
//       category: 'Equipment',
//       price: '₹8,50,000',
//       image: '/trac.jpg',
//       description: 'High-performance tractor with advanced features for efficient farming operations.',
//     },
//     {
//       name: 'Organic Wheat Seeds',
//       category: 'Seeds',
//       price: '₹2,500/kg',
//       image: '/iri.jpg',
//       description: 'High-yield, disease-resistant wheat seeds perfect for Indian climate.',
//     },
//     {
//       name: 'Smart Drip Irrigation Kit',
//       category: 'Irrigation',
//       price: '₹15,000',
//       image: '/trac.jpg',
//       description: 'Water-efficient irrigation system with smart controls and monitoring.',
//     },
//     {
//       name: 'Solar Water Pump',
//       category: 'Solar',
//       price: '₹35,000',
//       image: '/iri.jpg',
//       description: 'Renewable energy solution for water pumping needs with zero operating costs.',
//     },
//     {
//       name: 'Multi-Crop Harvester',
//       category: 'Equipment',
//       price: '₹12,00,000',
//       image: '/trac.jpg',
//       description: 'Versatile harvester suitable for multiple crop types with minimal grain loss.',
//     },
//     {
//       name: 'Bio-Fertilizer Pack',
//       category: 'Fertilizers',
//       price: '₹1,200',
//       image: '/iri.jpg',
//       description: 'Organic fertilizer that improves soil health and increases crop yield naturally.',
//     },
//     {
//       name: 'Precision Seeder',
//       category: 'Equipment',
//       price: '₹75,000',
//       image: '/trac.jpg',
//       description: 'Advanced seeding equipment for precise seed placement and spacing.',
//     },
//     {
//       name: 'Crop Monitoring Drone',
//       category: 'Technology',
//       price: '₹1,20,000',
//       image: '/iri.jpg',
//       description: 'Aerial monitoring solution for crop health assessment and field mapping.',
//     },
//   ]

//   const filteredProducts = activeCategory === 'All Products'
//     ? products
//     : products.filter(product => product.category === activeCategory.replace(' & Fertilizers', ''))

//   return (
//     <>
//       {/* Product Categories */}
//       <section id="products" className="py-20 md:py-32 bg-gradient-to-b from-white to-green-50">
//         <div className="container">
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8 }}
//             className="mb-16 text-center"
//           >
//             <h2 className="text-4xl font-extrabold tracking-tight text-green-900 sm:text-5xl md:text-6xl">
//               Explore Our B2B Product Categories
//             </h2>
//             <p className="mx-auto mt-4 max-w-[800px] text-lg text-gray-600 md:text-xl">
//               Discover a comprehensive range of farming solutions tailored for Indian agricultural businesses.
//             </p>
//           </motion.div>
//           <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
//             {categories.map((category, i) => (
//               <motion.div
//                 key={i}
//                 initial={{ opacity: 0, y: 30 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.6, delay: i * 0.1 }}
//                 className="group relative rounded-2xl bg-white p-6 shadow-lg transition-all hover:shadow-xl hover:-translate-y-1"
//               >
//                 <div className="absolute top-0 left-1/2 h-2 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full bg-green-600"></div>
//                 <div className="mb-4 rounded-full bg-green-100 p-3 w-fit">
//                   <category.icon className="h-8 w-8 text-green-600" />
//                 </div>
//                 <h3 className="mb-2 text-xl font-bold text-green-900">{category.title}</h3>
//                 <p className="mb-4 text-gray-600">{category.description}</p>
//                 <Link
//                   href="#catalog"
//                   onClick={() => setActiveCategory(category.title)}
//                   className="inline-flex items-center text-sm font-semibold text-green-600 hover:text-green-700"
//                 >
//                   Explore Now <ChevronRight className="ml-1 h-4 w-4" />
//                 </Link>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Product Catalog */}
//       <section id="catalog" className="py-20 md:py-32 bg-gray-50">
//         <div className="container">
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8 }}
//             className="mb-16 text-center"
//           >
//             <h2 className="text-4xl font-extrabold tracking-tight text-green-900 sm:text-5xl md:text-6xl">
//               Our Premium Product Catalog
//             </h2>
//             <p className="mx-auto mt-4 max-w-[800px] text-lg text-gray-600 md:text-xl">
//               Browse our high-quality farming products designed to enhance efficiency and yield.
//             </p>
//           </motion.div>

//           {/* Category Tabs */}
//           <div className="mb-10 flex flex-wrap justify-center gap-3">
//             {['All Products', 'Tractors', 'Seeds', 'Irrigation', 'Solar', 'Fertilizers', 'Technology'].map((tab, i) => (
//               <motion.button
//                 key={i}
//                 initial={{ opacity: 0, scale: 0.9 }}
//                 animate={{ opacity: 1, scale: 1 }}
//                 transition={{ duration: 0.6, delay: i * 0.1 }}
//                 onClick={() => setActiveCategory(tab)}
//                 className={`rounded-full px-5 py-2 text-sm font-semibold transition-all ${
//                   activeCategory === tab
//                     ? 'bg-green-600 text-white'
//                     : 'bg-white text-gray-700 hover:bg-green-100'
//                 }`}
//               >
//                 {tab}
//               </motion.button>
//             ))}
//           </div>

//           {/* Products Grid */}
//           <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
//             {filteredProducts.map((product, i) => (
//               <motion.div
//                 key={i}
//                 initial={{ opacity: 0, y: 30 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.6, delay: i * 0.1 }}
//                 className="group overflow-hidden rounded-2xl bg-white shadow-lg transition-all hover:shadow-xl hover:-translate-y-1"
//               >
//                 <div className="relative overflow-hidden">
//                   <img
//                     src={product.image || '/placeholder.svg'}
//                     width={300}
//                     height={200}
//                     alt={product.name}
//                     className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105"
//                   />
//                   <div className="absolute inset-0 bg-green-900/20 opacity-0 transition-opacity group-hover:opacity-100"></div>
//                 </div>
//                 <div className="p-6">
//                   <div className="mb-3 flex items-center justify-between">
//                     <span className="text-sm font-semibold text-green-600">{product.category}</span>
//                     <span className="text-lg font-bold text-green-900">{product.price}</span>
//                   </div>
//                   <h3 className="mb-2 text-xl font-bold text-green-900">{product.name}</h3>
//                   <p className="mb-4 text-sm text-gray-600">{product.description}</p>
//                   <div className="flex items-center justify-between">
//                     <button className="rounded-full bg-green-600 px-4 py-2 text-sm font-semibold text-white transition-all hover:bg-green-700">
//                       Add to Quote
//                     </button>
//                     <Link
//                       href={`/product/${product.name.toLowerCase().replace(/\s+/g, '-')}`}
//                       className="flex items-center text-sm font-semibold text-green-600 hover:text-green-700"
//                     >
//                       View Details <ChevronRight className="ml-1 h-4 w-4" />
//                     </Link>
//                   </div>
//                 </div>
//               </motion.div>
//             ))}
//           </div>

//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6, delay: 0.2 }}
//             className="mt-12 text-center"
//           >
//             <Link
//               href="/catalog"
//               className="inline-flex h-12 items-center justify-center rounded-full bg-green-600 px-8 text-base font-semibold text-white shadow-lg transition-all hover:bg-green-700 hover:scale-105"
//             >
//               View Full Catalog <ChevronRight className="ml-2 h-5 w-5" />
//             </Link>
//           </motion.div>
//         </div>
//       </section>
//     </>
//   )
// }

// export default Products