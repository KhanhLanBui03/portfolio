import React from 'react';

const Experience = () => {
    return (
        <section id='experience' className='text-gray-800 bg-white body-font'>
            <div className='container px-5 py-24 mx-auto'>
                <div className='flex flex-col text-center w-full mb-20'>
                    <h1
                        data-aos='fade-up'
                        data-aos-delay='300'
                        className='sm:text-4xl text-3xl font-bold title-font mb-4 text-gray-900'
                    >
                        Experience & Growth
                    </h1>
                    <p
                        data-aos='fade-up'
                        data-aos-delay='400'
                        className='lg:w-2/3 mx-auto leading-relaxed text-base text-gray-600'
                    >
                        While I’m still early in my career, I’ve actively built real-world projects, participated in group work, and am constantly expanding my skills in software development.
                    </p>
                </div>

                <div
                    data-aos='fade-up'
                    data-aos-delay='500'
                    className='flex flex-wrap -m-4 text-center'
                >
                    {/* Personal Projects */}
                    <div className='p-4 md:w-1/4 sm:w-1/2 w-full'>
                        <div className='border-2 border-blue-200 px-4 py-6 rounded-lg shadow-sm hover:shadow-md transition'>
                            <h2 className='title-font font-semibold text-2xl text-gray-900'>5+</h2>
                            <p className='leading-relaxed text-gray-600'>Personal Projects</p>
                        </div>
                    </div>

                    {/* Group Projects */}
                    <div className='p-4 md:w-1/4 sm:w-1/2 w-full'>
                        <div className='border-2 border-blue-200 px-4 py-6 rounded-lg shadow-sm hover:shadow-md transition'>
                            <h2 className='title-font font-semibold text-2xl text-gray-900'>3+</h2>
                            <p className='leading-relaxed text-gray-600'>Group Projects</p>
                        </div>
                    </div>

                    {/* Technologies Used */}
                    <div className='p-4 md:w-1/4 sm:w-1/2 w-full'>
                        <div className='border-2 border-blue-200 px-4 py-6 rounded-lg shadow-sm hover:shadow-md transition'>
                            <h2 className='title-font font-semibold text-2xl text-gray-900'>10+</h2>
                            <p className='leading-relaxed text-gray-600'>Technologies Used</p>
                        </div>
                    </div>

                    {/* Learning Mindset */}
                    <div className='p-4 md:w-1/4 sm:w-1/2 w-full'>
                        <div className='border-2 border-blue-200 px-4 py-6 rounded-lg shadow-sm hover:shadow-md transition'>
                            <h2 className='title-font font-semibold text-2xl text-gray-900'>∞</h2>
                            <p className='leading-relaxed text-gray-600'>Learning Mindset</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Experience;
