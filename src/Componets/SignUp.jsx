import React, { useState } from 'react'
import { motion } from 'framer-motion'

const SignUp = ({ onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Sign Up Successful! 🎉')
    onClose()
  }

  return (
    <motion.div
      className="fixed inset-0 flex items-center justify-center bg-black/70 z-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="relative bg-white/10 backdrop-blur-lg p-8 sm:p-10 rounded-2xl shadow-2xl w-[90%] sm:w-[400px] text-white"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4 }}
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80')",
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/70 rounded-2xl"></div>

        {/* Content */}
        <div className="relative z-10">
          <button
            onClick={onClose}
            className="absolute top-3 right-3 text-white text-lg font-bold hover:text-gray-300"
          >
            ✕
          </button>

          <h2 className="text-3xl font-bold mb-6 text-center">Create Account 🏠</h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block mb-1 text-sm">Full Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full p-2 rounded-lg border border-gray-300 text-black"
                placeholder="Enter your name"
                required
              />
            </div>

            <div>
              <label className="block mb-1 text-sm">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full p-2 rounded-lg border border-gray-300 text-black"
                placeholder="Enter your email"
                required
              />
            </div>

            <div>
              <label className="block mb-1 text-sm">Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="w-full p-2 rounded-lg border border-gray-300 text-black"
                placeholder="Enter your password"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-500 hover:bg-blue-600 transition text-white py-2 rounded-full font-semibold"
            >
              Sign Up
            </button>
          </form>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default SignUp
