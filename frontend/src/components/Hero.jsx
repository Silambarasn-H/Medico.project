import React from 'react'
import { useNavigate } from 'react-router-dom'
import { LucideArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'

const Hero = () => {
    const navigate = useNavigate()

    return (
        <div className='flex flex-col md:flex-row flex-wrap bg-primary rounded-3xl px-6 md:px-10 lg:px-20'>
            {/* Left Side */}
            <motion.div 
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className='md:w-1/2 flex flex-col items-start justify-center gap-4 py-10 m-auto md:py-[10vw] md:mb-[-30px]'
            >
                <p className='text-3xl md:text-4xl lg:text-5xl text-white font-semibold leading-tight md:leading-tight lg:leading-tight'>
                    Book Appointment <br /> With Trusted Doctors
                </p>
                <div className='flex flex-col md:flex-row items-center gap-3 text-white text-sm font-light'>
                    <p>Simply browse through our extensive list of trusted doctors, <br className='hidden sm:block' /> schedule your appointment hassle-free.</p>
                </div>
                <a href='#speciality' className='flex items-center gap-2 bg-white px-8 py-3 rounded-full text-gray-600 text-sm m-auto md:m-0 hover:scale-105 transition-all duration-300'>
                    Book appointment <LucideArrowRight size={18} />
                </a>
            </motion.div>

            {/* Right Side */}
            <div className='md:w-1/2 relative'>
                {/* I will use a placeholder or image from search if I could, but I'll stick to a nice colored div or a generic medical image URL if I had one. I'll use a high quality medical illustration URL */}
                <img className='w-full md:absolute bottom-0 h-auto rounded-lg' src="https://res.cloudinary.com/dqr6i8vfy/image/upload/v1712217686/header_img_p6qnxz.png" alt="" />
            </div>
        </div>
    )
}

export default Hero
