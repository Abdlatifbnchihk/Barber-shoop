import React from 'react'
import { useEffect } from "react";

import AOS from 'aos';
import 'aos/dist/aos.css';

// import { motion } from "framer-motion";
// import Reveal from './Reveal';

import chairImage from "../assets/images/vintage-chair-barbershop.jpg"

export default function Home() {
  useEffect(() => {
    AOS.init({
      duration: 800, // animation duration
      easing: 'ease-in-out', // animation easing
      once: false, // whether animation should happen only once
    });
  }, []);
  return (
    <section
     data-aos="fade-up"
      id="home"
      className="relative min-h-screen flex items-center justify-center"
    >
      <div className="content mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
            Barber Shop
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 text-pretty">
            Experience the finest in traditional barbering with a contemporary twist. Where craftsmanship meets style.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <button className="border-2 px-3 py-2 rounded-xl text-lg font-medium hover:bg-[#d2ae40] transition">
              Book Your Cut
            </button>
            <button
              className="px-3 py-2 rounded-xl text-lg font-medium bg-[#c12828] hover:bg-primary hover:bg-[#d2ae40] transition "
            >
              View Services
            </button>
          </div>
        </div>
      </div>
      <div className="hidden absolute bottom-[-30px] right-[-70px] border-10 border-[#d6a354]  rounded-full lg:w-70 lg:h-67 lg:flex flex-col items-center justify-center">
        <img
          src={chairImage}
          alt="Barber Shop"
          className="absolute h-25 w-25 rounded-full bottom-[200px]  border-10 border-[#d6a354]"
        /> 
        <strong className="text-white">Hurry Up! <br /> Get good <br /> haircut.</strong>
        <button className="px-3 py-2 mt-5 rounded-xl text-lg font-medium bg-[#d2ae40] hover:bg-primary hover:bg-[#c12828] transition">Book a seat</button>
      </div>
    </section>
  )
}