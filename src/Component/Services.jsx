import React from "react"

import Reveal from "./Reveal"

import imag1 from "../assets/images/services/woman-cutting-hair-man-salon.jpg";
import imag2 from "../assets/images/services/hairdresser-grooming-their-client.jpg";
import imag3 from "../assets/images/services/hairdresser-grooming-client.jpg";
import imag4 from "../assets/images/services/boy-getting-haircut-salon-front-view.jpg";
import imag5 from "../assets/images/services/image__man.jpg";
import imag6 from "../assets/images/services/image__2man.jpg";

const services = [
  {
    image: imag1,
    title: "Hair cuts",
    price: "$36.00",
  },
  {
    image: imag2,
    title: "Washing",
    price: "$25.00",
  },
  {
    image: imag3,
    title: "Shavice",
    price: "$30.00",
  },
  {
    image: imag4,
    title: "kids",
    price: "$25.00",
  },
  {
    image: imag5,
    title: "Waxing",
    price: "$35.00",
  },
  {
    image: imag6,
    title: "The Full Service",
    price: "$45.00",
  },
] 

// console.log(services);


export default function Services() {
  return (
    <section id="services" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Our Services</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            return (
                <div key={index} className="relative group rounded-3xl overflow-hidden shadow-md" data-aos="fade-down">
            {/* Image */}
            <img
                src={service.image}
                alt={service.title}
                className="w-full h-auto block transform transition-transform duration-500 group-hover:scale-105"
            />

            {/* Overlay that reacts to image hover */}
            <div className="absolute top-0 left-0 w-full h-full flex justify-between items-end p-4 
                            bg-gradient-to-t from-black/60 to-transparent 
                            border-2 border-[#c12828] group-hover:border-[#d6a354] group-hover:border-5 transition-all duration-300 rounded-3xl">
                <h3 className="text-[26px] font-bold text-white">{service.title}</h3>
                <span className="bg-[#d6a354] text-black text-sm font-semibold px-4 py-1 rounded-full shadow">
                {service.price}
                </span>
            </div>
            </div>
        )})}
        </div>
      </div>
    </section>
  )
}