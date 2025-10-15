import React from 'react'
import { assets } from '../assets/assets'
import { motion } from 'framer-motion'

const About = () => {
    return (
        <>

            <motion.div
                initial={{ scale: 0.5 }}
                animate={{ scale: 1 }}
                className='flex flex-col items-center justify-center container mx-auto p-14
      md:px-20 lg:px-32 w-full overflow-hidden' id='About'>

                <h1 className='text-2xl sm:text-4xl font-bold mb-2'>
                    About <span className='underline underline-offset-4 decoration-1 under font-light'>
                        Our Brand
                    </span>
                </h1>

                <p className='text-grap-500 max-w-80 text-center mb-8'>
                    Passionate About Properties, Dedicated To Your Vision
                </p>

                <div className='flex flex-col md:flex-row items-center md:items-start md:gap-20'>
                    <img src={assets.brand_img} className='w-full sm:w-1/2 max-w-lg' alt="" />


                    <div className='flex flex-col mt-10 text-gray-600'>
                        <div className='grid grid-cols-2 gap-2 md:gap-10 w-full 2xl:pr-28'>
                            <div>
                                <p className='text-4xl font-medium text-gray-800'>10+</p>
                                <p>Years of Excellence</p>
                            </div>
                            <div>
                                <p className='text-4xl font-medium text-gray-800'>12+</p>
                                <p>Projects Completed</p>
                            </div>
                            <div>
                                <p className='text-4xl font-medium text-gray-800'>20+</p>
                                <p>Mn. Sq. Ft. Delivered</p>
                            </div>
                            <div>
                                <p className='text-4xl font-medium text-gray-800'>30+</p>
                                <p>Ongoing Projects</p>
                            </div>
                        </div>

                        {/* 👇 paragraph comes right after 4 divs */}
                        <p className='my-10 max-w-lg leading-relaxed'>
                            At Royal Estates, we connect buyers and sellers through trusted property solutions.
                            With years of experience, we ensure transparent transactions, expert consultation,
                            and a wide range of homes, offices, and investment opportunities. Our platform offers
                            affordable apartments, furnished flats, and office listings with fast support.

                        </p>
                        <button className='bg-blue-600 px-2 py-2 text-white rounded w-[25%]'>Learn more</button>
                    </div>
                </div>
            </motion.div>


        </>
    )
}

export default About
