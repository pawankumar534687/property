import React from 'react'
import { MdClose } from "react-icons/md";
import { Link } from 'react-router-dom';

const LoginModel = ({ onClose }) => {
    return (
        <div>
            <div className="fixed top-0 bottom-0 left-0  right-0 bg-black/50 flex items-center  justify-center z-9999 ">
                <div className="bg-white relative  w-[40%] max-lg:w-[70%] max-md:w-[80%] max-sm:w-[90%] rounded-xl p-6 flex justify-center items-center flex-col">
                    <button className='top-3 absolute  right-3 cursor-pointer' onClick={onClose}><MdClose size={28} /></button>
                    <div className='absolute w-24 pb-14'>
                        <img src="/allImages/mainlogo.png" alt="logo" />

                    </div>
                    <Link to="/login">Login</Link>
                    


                </div>
            </div>
        </div>
    )
}

export default LoginModel
