import React from 'react'

const Footer = () => {
  return (
    <div className='md:mx-10'>
      <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>

        {/* Left Side */}
        <div>
            <span className='text-2xl font-bold text-primary mb-5 inline-block'>MediConnect</span>
            <p className='w-full md:w-2/3 text-gray-600 leading-6'>
                MediConnect is a leading healthcare platform dedicated to making medical services accessible and hassle-free. Our mission is to connect patients with top-rated doctors across various specializations.
            </p>
        </div>

        {/* Center Side */}
        <div>
            <p className='text-xl font-medium mb-5'>COMPANY</p>
            <ul className='flex flex-col gap-2 text-gray-600'>
                <li>Home</li>
                <li>About us</li>
                <li>Contact us</li>
                <li>Privacy policy</li>
            </ul>
        </div>

        {/* Right Side */}
        <div>
            <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
            <ul className='flex flex-col gap-2 text-gray-600'>
                <li>+1-212-456-7890</li>
                <li>support@mediconnect.com</li>
            </ul>
        </div>

      </div>

      {/* Copyright */}
      <div>
          <hr />
          <p className='py-5 text-sm text-center'>Copyright 2026 @ MediConnect - All Right Reserved.</p>
      </div>
    </div>
  )
}

export default Footer
