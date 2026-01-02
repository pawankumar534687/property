import React from 'react'
import { Link } from 'react-router-dom'
import { FaFacebookF } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaLinkedinIn } from "react-icons/fa";
import { IoLogoInstagram } from "react-icons/io5";
import { IoLogoYoutube } from "react-icons/io5";


const foot = [
    {
        id: 1,
        title: "ABOUT US",
        link: "/"
    },
    {
        id: 2,
        title: "CAREERS",
        link: "/"
    },
    {
        id: 3,
        title: "CONTACT US",
        link: "/"
    },
    {
        id: 4,
        title: "TERMS & PRIVACY POLICY",
        link: "/"
    },
]

const Footer = () => {
    return (
        <div>


            <div className='app-container bg-black flex justify-between items-center rounded-t-xl'>
                <div className=' p-8'>
                    <div className='text-white'>
                        {
                            foot.map((item, index) => (
                                <Link to={item.link} key={item.id} className='font-semibold'>
                                    {item.title}
                                    <span className='px-3'>|</span>
                                </Link>
                            ))
                        }

                    </div>
                    <div className='text-white font-semibold flex items-center gap-2'>
                        <span> COUNTRY :</span>
                        <span className='flex items-center gap-1'><img className='w-5 h-5' src="/allImages/world.png" alt="" /> <span>INDIA</span></span>

                    </div>
                    <div className="text-center text-sm text-gray-500">

                        © {new Date().getFullYear()} Inzaagi. All rights reserved.


                    </div>


                </div>
                <div className="p-8 flex flex-col gap-6">

                    {/* SOCIAL ICONS */}
                    <div className="flex flex-wrap gap-4 text-lg text-black justify-center sm:justify-start">
                        <Link className="bg-white p-2 rounded-full flex items-center justify-center">
                            <FaFacebookF />
                        </Link>
                        <Link className="bg-white p-2 rounded-full flex items-center justify-center">
                            <FaXTwitter />
                        </Link>
                        <Link className="bg-white p-2 rounded-full flex items-center justify-center">
                            <FaLinkedinIn />
                        </Link>
                        <Link className="bg-white p-2 rounded-full flex items-center justify-center">
                            <IoLogoInstagram />
                        </Link>
                        <Link className="bg-white p-2 rounded-full flex items-center justify-center">
                            <IoLogoYoutube />
                        </Link>
                    </div>

                    {/* APP STORE BUTTONS */}
                    <div className="flex flex-col lg:flex-row justify-center items-center gap-3">
                        <img className="w-24 h-auto" src="/svgs/appstore.svg" alt="app store" />
                        <img className="w-24 h-auto" src="/svgs/googleplay.svg" alt="google play" />
                        <img className="w-24 h-auto" src="/svgs/appgallery.svg" alt="app gallery" />
                    </div>

                </div>


            </div>
        </div>
    )
}

export default Footer
