import React from 'react';
import { logo } from '../assets';
import { Link } from 'react-router-dom';
import { FaRegCalendarAlt } from "react-icons/fa";

const Navbar = () => {
    return (
        <div className='w-full bg-red'>
            <div className="relative w-full h-auto">
                <div className='top-[18px] w-full px-[130px] py-[15px]
                    flex flex-row items-center justify-between xl:px-[60px] md:px-[20px]'>
                    <Link to={"/"} className='text-[30px] cursor-pointer'>
                        <img
                            src={logo}
                            alt="logo"
                            loading="lazy"
                            width={100}
                            height={100}
                        />
                    </Link>

                    <button
                        className="bg-transparent border-[2px] border-white rounded-[3px] cursor-pointer outline-none 
                        px-4 py-2 flex flex-row items-center relative overflow-hidden group md:px-2 md:py-[6px]"
                        onClick={() => window.open('https://calendly.com/masteragon126/discovery-call-with-al-agon', '_blank')}
                    >
                        <FaRegCalendarAlt className="text-white text-[22px] mr-[8px] group-hover:text-grey z-10 md:text-[18px] md:mr-[6px]" />
                        <p className="text-[18px] font-[400] text-white group-hover:text-black transition-colors duration-300 z-10 md:text-[15px]">BOOK A CALL</p>
                        <span className="absolute inset-0 bg-white transition-all duration-500 ease-in-out group-hover:w-full w-0"></span>
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Navbar 