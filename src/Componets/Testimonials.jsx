import React from 'react'
import { assets, testimonialsData } from '../assets/assets'

const Testimonials = () => {
  return (
    <div className='container mx-auto py-10 lg:px-32 w-full overflow-hidden' id="Testimonials">
      <h1 className='mb-2 font-bold text-center text-2xl sm:text-4xl'>Customer <span className='underline underline-offset-4 decoration-1 under font-light'>Testimonials</span></h1>
      <p className='text-center text-gray-400 mx-auto max-w-80 mb-12'>Real Story From Those Who Found Home With Us</p>

      <div className='flex flex-wrap justify-center gap-8'>
        {testimonialsData.map((testimonial,index)=>(
            <div key={index} className='max-w-[340px] rounded border shadow-lg px-8 py-12 text-center'>
                <img src={testimonial.image} className='w-20 h-20 rounded-full mx-auto mb-4' alt="" />
                <h2 className='text-xl text-gray-700 font-medium'>{testimonial.name}</h2>
                <p className='text-sm mb-4 text-gray-500'>{testimonial.title}</p>
                <div className='flex text-center gap-1 text-red-400 justify-center mb-4'>
                    {
                        Array.from({length:testimonial.rating},(item,index)=>(
                            <img key={index} src={assets.star_icon} alt="" />
                        ))
                    }
                </div>
                <p className='text-gray-500'>{testimonial.text}</p>

            </div>
        ))}
      </div>
    </div>
  )
}

export default Testimonials
