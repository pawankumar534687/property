import React, { useState } from 'react'
import { nav } from "../navbar/Navbar"
import { HiMenu } from "react-icons/hi";
import { Link } from 'react-router-dom';

const Hero = () => {
    const [navs, setnavs] = useState(false)
    return (
        <div >
            <div className="app-container">

                <div className="hidden md:block">
                    <div className="w-full md:h-100 lg:h-130 xl:h-150 bg-[url('/allImages/hero.jpg')] bg-cover bg-center rounded-xl">
                        <div className='flex justify-center items-center flex-col pt-14'>

                            <h1 className='text-white lg:text-4xl max-lg:text-3xl font-bold'>Real homes live here</h1>
                            <h4 className='text-white lg:text-xl max-lg:text-md font-bold'>Real Data. Real Brokers. Real Properties.</h4>
                        </div>
                    </div>
                </div>
            </div>


            <div className="block md:hidden">
                <div className="w-full min-h-70 bg-[url('/allImages/smallhero.jpg')] bg-cover bg-center  ">
                    <div className=' flex justify-between mx-2 py-2'>

                        <div className="relative">
                            <button onClick={() => setnavs(!navs)}>
                                <HiMenu size={24} />
                            </button>

                            {navs && (
                                <div className="absolute top-6 left-0 w-40 bg-white shadow-lg rounded-lg p-4 flex flex-col gap-3 z-50">
                                    {nav.map((item) => (
                                        <Link
                                            key={item.id}
                                            to={item.link}
                                            className="text-gray-800"
                                        >
                                            {item.title}
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div className="h-6 flex items-center ">
                            <img
                                className="w-16 object-contain"
                                src="/allImages/smalllogo.webp"
                                alt="logo"
                            />
                        </div>

                    </div>

                    <div className='flex justify-center items-center flex-col pt-14'>

                        <h1 className='text-white lg:text-3xl max-lg:text-2xl font-bold'>Real homes live here</h1>
                        <h4 className='text-white lg:text-lg max-lg:text-sm font-bold'>Real Data. Real Brokers. Real Properties.</h4>
                    </div>



                </div>
            </div>
        </div>

    )
}

export default Hero
