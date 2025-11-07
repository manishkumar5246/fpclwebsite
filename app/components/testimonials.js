import React from 'react'

const Testimonial = () => {
  return (
  <>
          <section className="py-16 md:py-24">
          <div className="container">
            <div className="mb-12 text-center">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">What Our Customers Say</h2>
              <p className="mx-auto mt-4 max-w-[700px] text-muted-foreground">
                Hear from farmers who have transformed their agricultural practices with our solutions
              </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  name: "Rajesh Patel",
                  location: "Gujarat",
                  quote:
                    "The irrigation system from KisanTech has reduced my water usage by 40% while improving crop yield. Their after-sales service is exceptional.",
                },
                {
                  name: "Sunita Devi",
                  location: "Punjab",
                  quote:
                    "I've been using their tractors for 3 years now. The fuel efficiency and durability are unmatched. The financing options made it easy for me to upgrade my equipment.",
                },
                {
                  name: "Mohan Singh",
                  location: "Haryana",
                  quote:
                    "The high-yield seeds and organic fertilizers have transformed my farm's productivity. The expert consultation helped me choose the right products for my soil type.",
                },
              ].map((testimonial, i) => (
                <div key={i} className="rounded-lg border bg-background p-6 shadow-sm transition-all hover:shadow-md">
                  <div className="mb-4 text-green-600">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="inline h-5 w-5"
                      >
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                      </svg>
                    ))}
                  </div>
                  <p className="mb-4 italic text-muted-foreground">"{testimonial.quote}"</p>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">Farmer, {testimonial.location}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
  </>
  )
}

export default Testimonial