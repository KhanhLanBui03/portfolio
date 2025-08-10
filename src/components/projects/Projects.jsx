import React from 'react'
import ecommerce from '../../../public/assets/image.png'

// Card cho mỗi Project
const ProjectCard = ({ image, title }) => (
    <div className="p-4 w-full sm:w-1/2 md:w-1/3 mb-6">
        <div className="rounded-lg overflow-hidden group hover:shadow-2xl transition duration-300 ease-in-out bg-blue-900/40 backdrop-blur-md">
            <img
                src={image}
                alt={title}
                className="object-cover object-center h-52 w-full group-hover:scale-105 transition-transform duration-300"
            />
            <div className="p-4">
                <h2 className="text-xl font-semibold text-white mb-2">{title}</h2>
                <a
                    href="https://forever-livid.vercel.app/"
                    className="text-blue-300 hover:text-blue-100 inline-flex items-center"
                >
                    Fullscreen
                    <svg
                        fill="none"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        className="w-4 h-4 ml-2"
                        viewBox="0 0 24 24"
                    >
                        <path d="M12 5l7 7-7 7M5 12h14" />
                    </svg>
                </a>
            </div>
        </div>
    </div>
)

export default function Projects() {
    const projects = [{ title: 'Ecommerce', image: ecommerce }]

    return (
        <section id="projects" className="text-gray-400 bg-blue-950 body-font">
            <div className="container px-5 py-16 mx-auto">
                {/* Header */}
                <div data-aos="fade-up" className="flex flex-col text-center w-full mb-12">
                    <h1 className="text-3xl font-bold title-font mb-4 text-white">My Projects</h1>
                    <p className="lg:w-2/3 mx-auto leading-relaxed text-base">
                        A selection of projects I've worked on recently. Want to see more?{' '}
                        <a href="#" className="text-blue-400 hover:underline">Contact me</a>.
                    </p>
                    <div className="mt-6">
                        <button
                            type="button"
                            className="text-gray-900 bg-white hover:bg-blue-300 focus:ring-4 focus:ring-blue-300 font-semibold rounded-full text-sm px-6 py-2 transition"
                        >
                            View all
                        </button>
                    </div>
                </div>

                {/* Project List */}
                <div data-aos="fade-up" data-aos-delay="300" className="flex flex-wrap -m-4 justify-center">
                    {projects.map((project, index) => (
                        <ProjectCard key={index} {...project} />
                    ))}
                </div>
            </div>
        </section>
    )
}
