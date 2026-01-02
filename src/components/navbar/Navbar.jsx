import React from 'react'
import { Link } from 'react-router-dom'



export const nav = [
    {
        id: 1,
        title: "Find my Agent",
        link: "/",
    },
    {
        id: 2,
        title: "Sell My Property",
        link: "/",
    },
    {
        id: 3,
        title: "TruEstimate",
        link: "/",
    },
    {
        id: 4,
        title: "Dubai Transactions",
        link: "/",
    },
    {
        id: 5,
        title: "New Projects",
        link: "/",
    }

]

const Navbar = ({onClickShow}) => {





    return (
        <div className='app-container '>
            <div className='flex  justify-between items-center max-md:hidden'>
                <div className="h-20 flex items-center">
                    <img
                        className="w-32 object-contain"
                        src="/allImages/mainlogo.png"
                        alt="logo"
                    />
                </div>

                <div className='flex justify-center items-center gap-4 text-sm'>
                    {
                        nav.map((item, index) => (
                            <div key={item.id} className=''>
                                <Link className='cursor-pointer  rounded-lg px-3 py-2 text-sm font-semibold hover:bg-gray-100' to={item.link}>{item.title}</Link>
                            </div>
                        ))
                    }
                    <button onClick={onClickShow} className='border cursor-pointer border-gray-300 rounded-lg px-3 py-2 text-sm font-semibold hover:bg-gray-100'>Sign Up or Login in</button>
                </div>
            </div>
        </div>
    )
}

export default Navbar
