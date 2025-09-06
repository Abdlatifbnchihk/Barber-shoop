import React from "react";

import chairImage from "../assets/images/vintage-chair-barbershop.jpg"

export default function Gallery () {
    return (
        <section id="gallery" class="py-20 px-4 md:px-8 lg:px-16 bg-gray-50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <h2 class="text-3xl text-center font-bold mb-10 text-gray-900"> Gallery</h2>
                <strong className="text-[19px] mb-5 block">Starting at $25</strong>
                <div className="grid grid-cols-1 md:grid-cols-1 sm:grid-cols-1 lg:grid-cols-2 gap-10 items-center">
                    <div class="flex flex-col gap-5 mb-12 w-full" data-aos="fade-right">
                        <div class="flex justify-between items-center">
                            <h3 class="text-[28px] lg:text-[24px] md:text-[24px] sm:text-[24px] font-bold">Haircut:</h3>
                            <p class="text-lg font-bold text-[#d6a354]">$32.00</p>
                        </div>
                        <div class="flex justify-between items-center ">
                            <h3 class="text-[28px] lg:text-[24px] md:text-[24px] sm:text-[24px] font-bold">Beard Trim:</h3>
                            <p class="text-lg font-bold text-[#d6a354]">$26.00</p>
                        </div>
                        <div class="flex justify-between items-center ">
                            <h3 class="text-[28px] lg:text-[24px] md:text-[24px] sm:text-[24px] font-bold">Razor Cut:</h3>
                            <p class="text-lg font-bold text-[#d6a354]">$36.00</p>
                        </div>
                        <div class="flex justify-between items-center ">
                            <h3 class="text-[28px] font-bold lg:text-[24px] md:text-[24px] sm:text-[24px]">Shaves:</h3>
                            <p class="text-lg font-bold text-[#d6a354]">$30.00</p>
                        </div>
                        <div class="flex justify-between items-center ">
                            <h3 class="text-[28px] lg:text-[24px] md:text-[24px] sm:text-[24px] font-bold">Style Color:</h3>
                            <p class="text-lg font-bold text-[#d6a354]">$25.00</p>
                        </div>
                    </div>
                    <div class="lg:w-full flex justify-center md:justify-center sm:justify-center lg:justify-end group " data-aos="fade-left">
                        <div className="w-80 h-63 lg:w-85 lg:h-70 sm:w-85 sm:h-70 md:w-85 md:h-70 bg-[#d6a354] rounded-lg transform transition-transform duration-500 group-hover:scale-105 hover:bg-gradient-to-r from-[#d6a354] to-cyan-600 shadow-xl">
                            <img src={chairImage} alt="Haircut 1" class="rounded-lg shadow-xl w-80 h-63 lg:w-85 lg:h-70 sm:w-85 sm:h-70 md:w-85 md:h-70 rotate-8" />
                        </div>    
                    </div>
                </div>  
            </div>      
        </section>
    )
}