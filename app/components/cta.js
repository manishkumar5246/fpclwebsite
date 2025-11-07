// import React from 'react'
// import Link from 'next/link'
// import { motion } from 'framer-motion'

// const CTA = () => {
//   return (
//     <section className="relative overflow-hidden bg-gradient-to-r from-green-700 to-green-500 py-20 md:py-28">
//       <div className="absolute inset-0 bg-[url('/grain-texture.png')] opacity-10"></div>
//       <div className="container relative z-10 text-center">
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//         >
//           <h2 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl">
//             Transform Your Agricultural Business Today
//           </h2>
//           <p className="mx-auto mt-4 max-w-[800px] text-lg text-green-100 md:text-xl">
//             Connect with our experts for tailored B2B solutions, personalized recommendations, and competitive quotes to elevate your farming operations.
//           </p>
//         </motion.div>
//         <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
//           <motion.div
//             initial={{ opacity: 0, scale: 0.9 }}
//             animate={{ opacity: 1, scale: 1 }}
//             transition={{ delay: 0.2, duration: 0.6 }}
//           >
//             <Link
//               href="#contact"
//               className="inline-flex h-12 items-center justify-center rounded-full bg-white px-8 text-base font-semibold text-green-700 shadow-lg transition-all hover:bg-green-50 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-300"
//             >
//               Contact Our Team
//             </Link>
//           </motion.div>
//           <motion.div
//             initial={{ opacity: 0, scale: 0.9 }}
//             animate={{ opacity: 1, scale: 1 }}
//             transition={{ delay: 0.3, duration: 0.6 }}
//           >
//             <Link
//               href="/register-fpo"
//               className="inline-flex h-12 items-center justify-center rounded-full border-2 border-white bg-transparent px-8 text-base font-semibold text-white shadow-sm transition-all hover:bg-white/10 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-300"
//             >
//               Register as FPO
//             </Link>
//           </motion.div>
//           <motion.div
//             initial={{ opacity: 0, scale: 0.9 }}
//             animate={{ opacity: 1, scale: 1 }}
//             transition={{ delay: 0.4, duration: 0.6 }}
//           >
//             <Link
//               href="/register-trader"
//               className="inline-flex h-12 items-center justify-center rounded-full border-2 border-white bg-transparent px-8 text-base font-semibold text-white shadow-sm transition-all hover:bg-white/10 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-300"
//             >
//               Register as Trader
//             </Link>
//           </motion.div>
//           <motion.div
//             initial={{ opacity: 0, scale: 0.9 }}
//             animate={{ opacity: 1, scale: 1 }}
//             transition={{ delay: 0.5, duration: 0.6 }}
//           >
//             <Link
//               href="/catalog"
//               className="inline-flex h-12 items-center justify-center rounded-full border-2 border-white bg-transparent px-8 text-base font-semibold text-white shadow-sm transition-all hover:bg-white/10 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-300"
//             >
//               Download Catalog
//             </Link>
//           </motion.div>
//         </div>
//       </div>
//       <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-green-900/20 to-transparent"></div>
//     </section>
//   )
// }

// export default CTA