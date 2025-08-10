import React, { useState } from 'react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const NavbarLinks = [
        { id: 1, name: 'Home', link: '#home' },
        { id: 2, name: 'Skills', link: '#skills' },
        { id: 3, name: 'Experience', link: '#experience' },
        { id: 4, name: 'My projects', link: '#projects' },
        { id: 5, name: 'Contact', link: '#contact' },
    ];

    return (
        <header data-aos="fade-up" className='absolute top-0 left-0 w-full z-20'>
            <div className='container mx-auto  p-5 flex items-center justify-around'>

                
                <a className='flex title-font font-medium text-white text-3xl'>
                    <span className='font-bold'>Portfolio</span>
                </a>

                
                <div className='md:hidden'>
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className='text-white text-3xl focus:outline-none'
                    >
                        {isOpen ? '✖' : '☰'}
                    </button>
                </div>

                {/* Menu desktop */}
                <nav className='hidden md:flex space-x-6 font-medium text-gray-300'>
                    {NavbarLinks.map((e) => (
                        <a key={e.id} href={e.link} className='hover:text-white'>
                            {e.name}
                        </a>
                    ))}
                </nav>

                {/* Contact button - desktop only */}
                <div className='hidden md:block'>
                    <button
                        type='button'
                        className='text-black bg-white hover:bg-blue-300 transition-all duration-300 shadow-md font-semibold rounded-full text-sm px-6 py-2'
                    >
                        Contact
                    </button>
                </div>
            </div>

            {/* Mobile menu dropdown */}
            {isOpen && (
                <div className='md:hidden bg-gradient-to-r from-indigo-900 to-blue-800 py-4 px-4 space-y-3 text-center'>
                    {NavbarLinks.map((e) => (
                        <a
                            key={e.id}
                            href={e.link}
                            className='block text-white font-medium hover:text-blue-300'
                            onClick={() => setIsOpen(false)} // tự động đóng menu khi bấm
                        >
                            {e.name}
                        </a>
                    ))}
                    <button
                        type='button'
                        className='mt-3 text-black bg-white hover:bg-blue-300 transition-all duration-300 shadow-md font-semibold rounded-full text-sm px-6 py-2'
                        onClick={() => setIsOpen(false)}
                    >
                        Contact
                    </button>
                </div>
            )}
        </header>
    );
};

export default Navbar;
