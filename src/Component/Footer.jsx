import React from "react"

import { LuFacebook } from "react-icons/lu";
import { FaInstagram, FaTwitter, FaCut  } from "react-icons/fa";


export default function Footer() {
  return (
    <footer className=" border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12" data-aos="fade-up">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4 cursor-pointer">
              <FaCut className="h-8 w-8 text-gray-700" />
              <span className="text-xl font-bold text-gray-700">Classic Cuts</span>
            </div>
            <p className="text-black mb-4 text-pretty">
              Where traditional barbering meets modern style. Experience the finest in men's grooming with our expert
              barbers and premium services.
            </p>
            <div className="flex space-x-4">
              <LuFacebook className="h-6 w-6 text-gray-700 hover:text-[#d2ae40] cursor-pointer transition-colors" />
              <FaInstagram className="h-6 w-6 text-gray-700 hover:text-[#d2ae40] cursor-pointer transition-colors" />
              <FaTwitter  className="h-6 w-6 text-gray-700 hover:text-[#d2ae40] cursor-pointer transition-colors" />
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-700 mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="text-black hover:text-[#d2ae40] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#services" className="text-black hover:text-[#d2ae40] transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#about" className="text-black hover:text-[#d2ae40] transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#gallery" className="text-black hover:text-[#d2ae40] transition-colors">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#contact" className="text-black hover:text-[#d2ae40] transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-700 mb-4">Services</h3>
            <ul className="space-y-2">
              <li>
                <span className="text-black transition-all hover:text-[#d2ae40]">Classic Haircuts</span>
              </li>
              <li>
                <span className="text-black transition-all hover:text-[#d2ae40]">Hot Towel Shaves</span>
              </li>
              <li>
                <span className="text-black  transition-all hover:text-[#d2ae40]">Beard Trimming</span>
              </li>
              <li>
                <span className="text-black transition-all hover:text-[#d2ae40]">Full Service Package</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-400 mt-8 pt-8 text-center">
          <p className="text-gray-700">© 2025 Classic Cuts Barbershop. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}