import React from 'react'
import fullstack from '../../../public/assets/fullstack.png'
import frontend from '../../../public/assets/frontend.avif'
import backend from '../../../public/assets/backend.jpeg'
// import CV_Resume from './CV_Resume.pdf'

const Skills = () => {
  return (
    <div>
      <main id='skills' className='py-6 px-4 sm:p-6 md:py-10 md:px-8'>
        <div className='max-w-4xl mx-auto grid grid-cols-1 lg:max-w-5xl lg:gap-x-20 lg:grid-cols-2'>

          {/* IMAGE SECTION */}
          <div 
            data-aos='fade-up' 
            data-aos-delay='300' 
            className='order-1 lg:order-2 grid gap-4 col-start-1 col-end-3 row-start-1 
                       sm:mb-6 sm:grid-cols-4 lg:gap-6 lg:col-start-2 lg:row-end-6 
                       lg:row-span-6 lg:mb-0'
          >
            <img 
              src={fullstack} 
              alt="Fullstack" 
              className='w-full h-60 object-cover rounded-lg sm:h-52 sm:col-span-2 lg:col-span-full' 
              loading='lazy' 
            />
            <img 
              src={frontend} 
              alt="Frontend" 
              className='hidden w-full h-52 object-cover rounded-lg sm:block sm:col-span-2 md:col-span-1 lg:row-start-2 lg:col-span-2 lg:h-32' 
              loading='lazy' 
            />
            <img 
              src={backend} 
              alt="Backend" 
              className='hidden w-full h-52 object-cover rounded-lg md:block lg:row-start-2 lg:col-span-2 lg:h-32' 
              loading='lazy' 
            />
          </div>

          {/* TEXT SECTION */}
          <div 
            data-aos='fade-up' 
            data-aos-delay='300' 
            className='order-2 lg:order-1 relative p-3 col-start-1 row-start-1 
                       flex flex-col-reverse rounded-lg bg-gradient-to-t 
                       from-black/75 via-black/0 sm:bg-none sm:row-start-2 
                       sm:p-0 lg:row-start-1'
          >
            <h1 className='mt-1 text-lg font-semibold text-white sm:text-slate-900 md:text-3xl'>
              Full-stack developer
            </h1>
            <p className='text-sm leading-4 font-medium text-white sm:text-slate-500 md:text-blue-900'>
              Skills
            </p>
          </div>

          {/* DOWNLOAD BUTTON */}
          <div className='order-3 mt-4 md:col-start-1 md:row-start-3 self-center lg:mt-2 lg:col-start-1 lg:row-start-3 lg:row-end-4'>
            <a href='' download>
              <button 
                data-aos='fade-up' 
                data-aos-delay='500' 
                type='button' 
                className='text-white bg-blue-950 hover:bg-blue-700 focus:outline-none focus:ring-4 
                           focus:ring-blue-700 font-semibold rounded-full text-xs sm:text-sm 
                           px-4 py-2 text-center'
              >
                Download CV
              </button>
            </a>
          </div>

          {/* DESCRIPTION TEXT */}
          <p 
            data-aos='fade-up' 
            data-aos-delay='600' 
            className='order-4 mt-4 text-sm leading-6 col-start-1 sm:col-span-2 
                       lg:mt-6 lg:row-start-4 text-blue-950 lg:col-span-1'
          >
            Experienced in full-stack development using <strong>Spring Boot</strong> for backend and <strong>ReactJS</strong> for frontend to build scalable, performant web applications.  
            Skilled in <strong>ReactJS</strong> combined with <strong>Tailwind CSS</strong> to create beautiful and responsive user interfaces quickly.  
            Proficient in <strong>Spring Boot</strong> with <strong>Hibernate</strong> for efficient database management and ORM in Java enterprise applications.
          </p>
        </div>
      </main>
    </div>
  )
}

export default Skills
