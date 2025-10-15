import React, { useState } from 'react'
import { assets } from '../assets/assets'
import SignUp from './SignUp'

const Navbar = () => {
  const [mobilemenu, setMobilemenu] = useState(false)
  const [showSignUp, setShowSignUp] = useState(false)
   const toggleSignUp = () => setShowSignUp(!showSignUp)
  return (
    <>
      <div className='absolute top-0 left-0 w-full z-10'>
        <div className='container mx-auto flex justify-between items-center py-4 px-6
        md:px-20 lg:px-32 bg-transparent'>
          <img src={assets.logo} alt="" />
          <ul className='hidden md:flex gap-7 text-white '>
            <a href="#Header" className='cursor-pointer hover:text-gray-400'>Home</a>
            <a href="#About" className='cursor-pointer hover:text-gray-400'>About</a>
            <a href="#projects" className='cursor-pointer hover:text-gray-400'>Projcets</a>
            <a href="#Testimonials" className='cursor-pointer hover:text-gray-400'>Testimonials</a>

          </ul>
          {/* <button className='hidden md:block bg-white px-8 py-2 rounded-full '>Sign Up</button> */}
          <button
            onClick={toggleSignUp}
            className="hidden md:block bg-white text-black px-8 py-2 rounded-full hover:bg-gray-200 transition"
          >
            Sign Up
          </button>


          <img src={assets.menu_icon} onClick={() => setMobilemenu(true)} className='md:hidden w-7 cursor-pointer' alt="" />
        </div>
        {/* ---------mobile menu--------- */}
        <div className={`md:hidden ${mobilemenu ? 'fixed w-full' : 'h-0 w-0'}
         right-0 bottom-0 top-0 overflow-hidden bg-white transition-all`}>
          <div className='flex justify-end p-6 cursor-pointer'>
            <img src={assets.cross_icon} onClick={() => setMobilemenu(false)} className='w-6' alt="" />
          </div>
          <ul className='flex flex-col items-center gap-2 mt-5 px-5 text-lg font-medium'>
            <a onClick={() => setMobilemenu(false)} href="#Header" className='px-4 py-2 rounded-full inline-block'>Home</a>
            <a onClick={() => setMobilemenu(false)} href="#About" className='px-4 py-2 rounded-full inline-block'>About</a>
            <a onClick={() => setMobilemenu(false)} href="#projects" className='px-4 py-2 rounded-full inline-block'>Contact</a>
            <a onClick={() => setMobilemenu(false)} href="#Testimonials" className='px-4 py-2 rounded-full inline-block'>Testimonials</a>


          </ul>
        </div>

      </div>
       {showSignUp && <SignUp onClose={toggleSignUp} />}
    </>
  )
}

export default Navbar
