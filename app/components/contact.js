import React from 'react'
import { Phone, Mail, MapPin, Send } from 'lucide-react'

const Contact = () => {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-gradient-to-b from-green-50 to-green-100 py-16 md:py-24"
    >
      {/* Subtle Dull Pattern Background */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%236b7280' fill-opacity='0.1'%3E%3Cpath d='M0 38c0-14.912 12.088-27 27-27s27 12.088 27 27-12.088 27-27 27S0 52.912 0 38zm73 0c0-14.912 12.088-27 27-27s27 12.088 27 27-12.088 27-27 27-27-12.088-27-27zM0 88c0-14.912 12.088-27 27-27s27 12.088 27 27-12.088 27-27 27S0 102.912 0 88zm73 0c0-14.912 12.088-27 27-27s27 12.088 27 27-12.088 27-27 27-27-12.088-27-27z'/%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: '100px 100px',
        }}
      ></div>

      {/* Top Wave */}
      <div className="absolute top-0 left-0 w-full">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
          <path
            d="M0 96L60 80C120 64 240 32 360 26.7C480 21.3 600 42.7 720 53.3C840 64 960 64 1080 58.7C1200 53.3 1320 42.7 1380 37.3L1440 32V0H1380C1320 0 1200 0 1080 0C960 0 840 0 720 0C600 0 480 0 360 0C240 0 120 0 60 0H0V96Z"
            fill="#86efac"
            opacity="0.6"
          />
        </svg>
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-green-900 tracking-tight">
            We’re Here to Help
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-green-700">
            Reach out to FPO Connect for expert guidance on farming solutions.
          </p>
        </div>

        <div className="grid gap-8 lg:gap-12 md:grid-cols-2">
          {/* Contact Info Card */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 md:p-8 shadow-lg border border-green-200">
            <h3 className="text-2xl font-bold text-green-900 mb-6">Contact Information</h3>

            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-green-100 rounded-lg">
                  <Phone className="h-5 w-5 text-green-700" />
                </div>
                <div>
                  <h4 className="font-semibold text-green-900">Phone</h4>
                  <p className="text-green-700">+91 1234 567 890</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-2 bg-green-100 rounded-lg">
                  <Mail className="h-5 w-5 text-green-700" />
                </div>
                <div>
                  <h4 className="font-semibold text-green-900">Email</h4>
                  <p className="text-green-700">info@fpcl.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-2 bg-green-100 rounded-lg">
                  <MapPin className="h-5 w-5 text-green-700" />
                </div>
                <div>
                  <h4 className="font-semibold text-green-900">Address</h4>
                  <p className="text-green-700 text-sm leading-relaxed">
                    FPCL Headquarters<br />
                    123 Agri Road, Sector 18<br />
                    Gurugram, Haryana 122001, India
                  </p>
                </div>
              </div>

              <div className="mt-6 p-4 bg-green-50 rounded-lg border border-green-200">
                <h4 className="font-semibold text-green-900 mb-2">Business Hours</h4>
                <div className="grid grid-cols-2 gap-2 text-sm text-green-700">
                  <span>Monday - Friday</span>
                  <span className="text-right">9:00 AM - 6:00 PM</span>
                  <span>Saturday</span>
                  <span className="text-right">10:00 AM - 4:00 PM</span>
                  <span>Sunday</span>
                  <span className="text-right text-red-600">Closed</span>
                </div>
              </div>
            </div>
          </div>

          {/* Quote Form Card */}
          <div className="bg-white rounded-2xl p-6 md:p-8 shadow-xl border border-green-100">
            <h3 className="text-2xl font-bold text-green-900 mb-6">Get a Quote</h3>
            <form className="space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-green-800 mb-1">
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    placeholder="Your full name"
                    className="w-full px-4 py-2.5 rounded-lg border border-green-200 bg-green-50/50 focus:ring-2 focus:ring-green-500 focus:border-green-500 transition"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-green-800 mb-1">
                    Phone
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    placeholder="+91 98765 43210"
                    className="w-full px-4 py-2.5 rounded-lg border border-green-200 bg-green-50/50 focus:ring-2 focus:ring-green-500 focus:border-green-500 transition"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-green-800 mb-1">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  className="w-full px-4 py-2.5 rounded-lg border border-green-200 bg-green-50/50 focus:ring-2 focus:ring-green-500 focus:border-green-500 transition"
                />
              </div>

              <div>
                <label htmlFor="product" className="block text-sm font-medium text-green-800 mb-1">
                  Interested In
                </label>
                <select
                  id="product"
                  className="w-full px-4 py-2.5 rounded-lg border border-green-200 bg-green-50/50 focus:ring-2 focus:ring-green-500 focus:border-green-500 transition"
                >
                  <option value="">Select a category</option>
                  <option value="equipment">Farming Equipment</option>
                  <option value="seeds">Seeds & Fertilizers</option>
                  <option value="irrigation">Irrigation Systems</option>
                  <option value="solar">Solar Solutions</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-green-800 mb-1">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  placeholder="Describe your farm size, crop type, or specific needs..."
                  className="w-full px-4 py-2.5 rounded-lg border border-green-200 bg-green-50/50 focus:ring-2 focus:ring-green-500 focus:border-green-500 transition resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg"
              >
                <Send className="h-5 w-5" />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 w-full rotate-180">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
          <path
            d="M0 96L60 80C120 64 240 32 360 26.7C480 21.3 600 42.7 720 53.3C840 64 960 64 1080 58.7C1200 53.3 1320 42.7 1380 37.3L1440 32V0H1380C1320 0 1200 0 1080 0C960 0 840 0 720 0C600 0 480 0 360 0C240 0 120 0 60 0H0V96Z"
            fill="#86efac"
            opacity="0.6"
          />
        </svg>
      </div>
    </section>
  )
}

export default Contact