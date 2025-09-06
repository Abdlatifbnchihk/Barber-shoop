import React from "react"

import image from "../assets/images/barber-customer-giving-high-five.jpg"

export default function About() {
  return (
    <section id="about" className="py-20 bg-muted">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8" data-aos="fade-left">
        <h2 className="text-3xl md:text- text-center font-bold text-foreground mb-6">About Us</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <img
              src={image}
              alt="Classic Cuts barbershop interior"
              className="rounded-lg shadow-xl w-full h-auto"
            />
          </div>
          <div>
            <p className="text-lg text-muted-foreground mb-6 text-pretty">
              Classic Cuts has been the cornerstone of traditional barbering in our community for over three decades.
              Our master barbers combine time-honored techniques with contemporary style to deliver an unparalleled
              grooming experience.
            </p>
            <p className="text-lg text-muted-foreground mb-8 text-pretty">
              We believe that a great haircut is more than just a service—it's an art form that builds confidence and
              expresses individuality. Every client leaves our chair looking and feeling their absolute best.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}