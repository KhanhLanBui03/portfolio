import React from 'react'
import Navbar from '../navbar/Navbar'
import me from '../../../public/assets/me.png'

const Hero = () => {
    return (
        <div className='relative overflow-hidden min-h-[550px] sm:min-h-[580px] flex flex-col items-center'>
            
            <div className='md:h-[700px] h-[990px] md:w-[1600px] w-[900px] bg-gradient-to-r absolute bg-blue-950 rounded-full transform rotate-6 -top-40 z-0'></div>
            <Navbar />

            {/* Hero Section */}
            <section className="flex flex-col-reverse md:flex-row items-center justify-between px-6 md:px-32 py-20 z-10 relative">
                {/* Left - Text */}
                <div className="md:w-1/2 text-center md:text-left mt-10 md:mt-0">
                    <p className="text-blue-400 text-sm uppercase tracking-widest">Hi, I'm</p>
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white leading-tight mb-4">
                        Bui Khanh Lan
                    </h1>
                    <p className="text-gray-300 text-lg mb-6">
                        Fullstack Developer passionate about building beautiful and performant web apps.
                    </p>
                    <button className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-purple-600 hover:to-blue-600 transition-all px-6 py-2 rounded-full font-medium text-white shadow-lg">
                        Download CV
                    </button>
                </div>

                {/* Right - Image (Avatar tròn) */}
                <div className="md:w-1/2 flex justify-center relative z-10">
                    <div className="relative group">
                        {/* Glow Effect */}
                        <div className="absolute -inset-2 bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-500 rounded-full blur-2xl opacity-40 group-hover:scale-105 transition-transform duration-300"></div>

                        {/* Circular Avatar */}
                        <img
                            src={me}
                            alt="Profile"
                            className="w-[280px] h-[280px] sm:w-[320px] sm:h-[320px] object-cover rounded-full border-4 border-white shadow-2xl z-10 relative"
                        />
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Hero
