import React from 'react'

const Navbar = () => {
    const NavbarLinks = [
        { id: 1, name: 'Home', link: '#home' },
        { id: 2, name: 'Skills', link: '#skills' },
        { id: 3, name: 'Experience', link: '#experience' },
        { id: 4, name: 'My projects', link: '#projects' },
        { id: 5, name: 'Contact', link: '#contact' },
    ]

    return (
        <header className='absolute flex justify-center items-center body-font top-0 z-20'>
            <div className='container mx-auto p-5  flex flex-wrap flex-col md:flex-row items-center justify-between'>


                <a className='flex title-font font-medium text-gray-900 mb-4 md:mb-0 '>
                    <span className='ml-3 mr-11 font-bold text-white text-3xl'>Portfolio</span>
                </a>


                <nav className='md:ml-auto md:mr-auto flex flex-wrap item-center text-base justify-center font-medium text-gray-300'>
                    {NavbarLinks.map((e) => (
                        <a key={e.id} href={e.link} className='mr-7 hover:text-white'>
                            {e.name}
                        </a>
                    ))}
                   
                </nav>

                {/* Nút Contact bên phải */}
                <button
                    type='button'
                   className='text-black bg-white hover:bg-blue-300 transition-all duration-300 shadow-md font-semibold rounded-full text-sm px-6 py-2'
 
                >
                    Contact
                </button>

            </div>
        </header>
    )
}

export default Navbar
