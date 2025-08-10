import React from 'react'
import Navbar from '../navbar/Navbar'
import me from '../../../public/assets/me3.png'
import { FaDownload } from 'react-icons/fa'

const Hero = () => {
    return (
        <div className='relative overflow-hidden min-h-[580px] flex flex-col items-center bg-gradient-to-b from-blue-950 via-black to-gray-900'>

            {/* Background glow gradient */}
            <div
                className="absolute -top-60 left-1/2 -translate-x-1/2 w-[1200px] h-[1200px] rounded-full blur-3xl opacity-30 z-0"
                style={{
                    background: 'radial-gradient(circle, rgba(147,51,234,0.3) 0%, transparent 70%)',
                }}
            ></div>


            {/* Navbar */}
            <Navbar />

            {/* Hero Content */}
            <section data-aos="fade-up" className="flex flex-col-reverse md:flex-row items-center justify-between px-6 md:px-32 py-20 z-10 relative w-full">

                {/* Left: Text */}
                <div className="md:w-1/2 text-center md:text-left mt-10 md:mt-0">
                    <p className="text-blue-400 text-sm uppercase tracking-widest">Hi, I'm</p>
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white leading-tight mb-4">
                        Bui Khanh Lan
                    </h1>
                    <p className="text-gray-300 text-lg mb-6">
                        Fullstack Developer passionate about building beautiful and performant web apps.
                    </p>
                    <button className="flex items-center gap-2 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-purple-600 hover:to-blue-600 transition-all px-6 py-3 rounded-full font-medium text-white shadow-lg hover:shadow-xl duration-300">
                        <FaDownload className="text-white" />
                        Download CV
                    </button>
                </div>

                {/* Right: Avatar */}
                <div className="md:w-1/2 flex justify-center relative z-10">
                    <div className="relative group hover:scale-105 transition-transform duration-500">
                        {/* Glow ring */}
                        <div className="absolute -inset-2 bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-500 rounded-full blur-3xl opacity-40 group-hover:opacity-60 transition duration-300"></div>

                        {/* Avatar */}
                        <img
                            src={me}
                            alt="Profile"
                            className="w-[280px] h-[280px] sm:w-[320px] sm:h-[320px] object-cover rounded-full border-4 border-white shadow-2xl relative z-10"
                        />
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Hero
