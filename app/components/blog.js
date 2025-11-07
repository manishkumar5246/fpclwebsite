// import React from 'react'
// import Link from 'next/link'
// import { ChevronRight } from 'lucide-react'

// const Blog = () => {
//   return (
//     <section id="blog" className="py-24 bg-gradient-to-b from-white to-gray-50">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="text-center mb-16">
//           <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
//             Insights from Our Blog
//           </h2>
//           <p className="mt-6 text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
//             Stay informed with expert advice, innovative farming techniques, and the latest industry trends to elevate your agricultural success.
//           </p>
//         </div>

//         <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
//           {[
//             {
//               title: "10 Ways to Increase Crop Yield with Organic Farming",
//               excerpt:
//                 "Discover sustainable techniques to boost crop yields while preserving soil health and minimizing chemical use.",
//               date: "May 5, 2023",
//               author: "Dr. Rajesh Kumar",
//               category: "Organic Farming",
//               image: "/wheat.jpg",
//             },
//             {
//               title: "The Future of Agriculture: Smart Farming Technologies",
//               excerpt:
//                 "Learn how IoT, AI, and automation are transforming agriculture and empowering Indian farmers with cutting-edge solutions.",
//               date: "April 22, 2023",
//               author: "Priya Sharma",
//               category: "Technology",
//               image: "/tech.jpg",
//             },
//             {
//               title: "Monsoon Preparedness: Protecting Your Crops",
//               excerpt:
//                 "Explore proven strategies to safeguard your crops from heavy rainfall and ensure resilience during the monsoon season.",
//               date: "April 10, 2023",
//               author: "Amit Patel",
//               category: "Seasonal Tips",
//               image: "/monsoon.jpg",
//             },
//           ].map((post, i) => (
//             <div
//               key={i}
//               className="group overflow-hidden rounded-2xl bg-white shadow-md hover:shadow-xl transition-all hover:-translate-y-1"
//             >
//               <div className="relative overflow-hidden">
//                 <img
//                   src={post.image}
//                   width={480}
//                   height={240}
//                   alt={post.title}
//                   loading="lazy"
//                   style={{ aspectRatio: '480/240' }}
//                   className="h-60 w-full object-cover transition-transform duration-300 group-hover:scale-105"
//                 />
//                 <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
//                 <div className="absolute top-4 left-4 rounded-full bg-green-600 px-4 py-1 text-sm font-semibold text-white shadow-sm">
//                   {post.category}
//                 </div>
//               </div>
//               <div className="p-6">
//                 <div className="mb-3 flex items-center gap-2 text-sm text-gray-500">
//                   <span>{post.date}</span>
//                   <span>•</span>
//                   <span>{post.author}</span>
//                 </div>
//                 <h3 className="mb-3 text-xl font-bold text-gray-900 group-hover:text-green-600 transition-colors">
//                   {post.title}
//                 </h3>
//                 <p className="mb-4 text-gray-600 line-clamp-3">{post.excerpt}</p>
//                 <Link
//                   href={`/blog/${post.title.toLowerCase().replace(/\s+/g, '-')}`}
//                   className="inline-flex items-center text-sm font-semibold text-green-600 hover:text-green-700 transition-colors"
//                 >
//                   Read More
//                   <ChevronRight className="ml-2 h-4 w-4" />
//                 </Link>
//               </div>
//             </div>
//           ))}
//         </div>

//         <div className="mt-16 text-center">
//           <Link
//             href="/blog"
//             className="inline-flex items-center px-8 py-4 bg-green-600 text-white text-base font-semibold rounded-full shadow-lg hover:bg-green-700 transition-all hover:scale-105"
//           >
//             Explore All Articles
//             <ChevronRight className="ml-3 h-5 w-5" />
//           </Link>
//         </div>
//       </div>
//     </section>
//   )
// }

// export default Blog