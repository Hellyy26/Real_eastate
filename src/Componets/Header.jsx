import React from 'react'
import Navbar from './Navbar'
import { motion } from 'framer-motion'

const Header = () => {
  return (
    <>
      <div
        className="min-h-screen mb-4 bg-cover bg-center flex items-center w-full overflow-hidden"
        style={{ backgroundImage: "url('/header_img.png')" }}
        id="Header"
      >
        <Navbar />
        <motion.div
          className="container text-center mx-auto py-4 px-6 md:px-20 lg:px-32 text-white "
          initial={{ x: -100, y: -100 }}
          animate={{ x: 1, y: 1 }}
          
        >
          <h2 className="text-5xl sm:text-6xl md:text-[82px] mt-17 inline-block font-semibold max-w-3xl">
            Explore home that fit your Dreams
          </h2>

          <div className="space-x-6 mt-17">
            <a href="#Projects" className="border border-white px-8 py-3 rounded hover:bg-white hover:text-black transition">
              Projects
            </a>
            <a href="#Contact" className="border border-white px-8 py-3 rounded bg-blue-500 hover:bg-blue-600 transition">
              Contact Us
            </a>
          </div>
        </motion.div>
      </div>
    </>
  )
}

export default Header
