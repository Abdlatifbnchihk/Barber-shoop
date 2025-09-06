import React from 'react'


// icons
import { FaPhoneAlt } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Get In Touch</h2>
          <p className="text-xl text-white max-w-2xl mx-auto text-pretty">
            Ready for your next cut? Book an appointment or drop by our shop.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12" data-aos="fade-up">
          <div>
            <div className="bg-white border border-[#d2ae40]  p-6 mb-8 space-y-6 rounded-xl flex flex-col flex-center">
              <div>
                <h1 className="text-black font-bold text-2xl">Hours of Operation</h1>
              </div>
              <div>
                <div className="space-y-2 bg-white">
                  <div className="flex justify-between">
                    <span className="text-card-foreground">Monday - Friday</span>
                    <span className="text-muted-foreground">9:00 AM - 7:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-card-foreground">Saturday</span>
                    <span className="text-muted-foreground">8:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-card-foreground">Sunday</span>
                    <span className="text-muted-foreground">10:00 AM - 4:00 PM</span>
                  </div>
                  <h1 className="text-black font-bold text-2xl mb-5">Oure Information</h1>
                  <div className="flex items-center gap-5">
                    <span className="text-[#d2ae40] text-[22px]"><FaPhoneAlt /></span>
                    <span className="text-muted-foreground">(+212) 654637287</span>
                  </div>
                  <div className="flex items-center gap-5">
                    <span className="text-[#d2ae40] text-[22px]"><MdEmail /></span>
                    <span className="text-muted-foreground">info@classiccuts.com</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-xl shadow-lg hover:border-t-3 hover:border-r-3 transition-all duration-300 bg-white border border-[#d2ae40] ">
            <div>
              <h1 className="text-black font-bold text-2xl mb-5">Send a Message
              </h1>
            </div>
            <div>
              <form className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input placeholder="full name" className="p-2 rounded-md border border-gray-400 focus:outline-sky-200   focus:bg-sky-300/15 hover:bg-sky-300/15 hover:border-0 transition-all" />
                  <input placeholder="Phone Number" className="p-2 rounded-md border border-gray-400 focus:outline-sky-200 focus:bg-sky-300/15 hover:bg-sky-300/15 hover:border-0 transition-all" />
                </div>
                <dir className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input placeholder="Email Address" type="email" className="p-2 rounded-md border border-gray-400 focus:outline-sky-200 focus:bg-sky-300/15 hover:bg-sky-300/15 hover:border-0 transition-all" />
                    <input placeholder="10:30" type="tel" className="p-2 rounded-md border border-gray-400 focus:outline-sky-200   focus:bg-sky-300/15 hover:bg-sky-300/15 hover:border-0 transition-all" />
                </dir>
                <textarea placeholder="Message " className="p-2 rounded-md border border-gray-400 focus:outline-sky-200   focus:bg-sky-300/15 hover:bg-sky-300/15 hover:border-0 transition-all w-full" />
                <div className="flex justify-center items-center">
                    <button className="w-full text-white px-3 py-2 mt-5 rounded-xl text-lg font-medium bg-[#c12828]  hover:bg-primary hover:bg-[#d2ae40] transition">Send Message</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}