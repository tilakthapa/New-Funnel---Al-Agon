import React from 'react';
import { Link } from "react-router-dom";
import { mobile, bgfacebook } from "../assets";
import { FaFacebookF } from "react-icons/fa6";

const FacebookGroup = () => {
    return (
        <div
            className="relative w-full h-auto bg-no-repeat bg-cover bg-fixed px-[130px] mb-[80px] flex flex-row items-start justify-between
                xl:px-[60px] md:px-[20px] md:mb-[60px] sm:mb-[40px]"
            style={{
                backgroundImage: `linear-gradient(to right, rgba(0, 0, 0, 1) 30%, rgba(0, 0, 0, 0.7) 70%), url(${bgfacebook})`,
            }}
        >
            {/* Overlay to ensure smooth blending */}
            <div className="absolute top-0 left-0 w-full h-full bg-transparent" />

            {/* Left Section: Text */}
            <div className="w-[60%] h-full py-[60px] xl:w-[60%] lg:w-full sm:py-[40px]">
                <h1 className="text-[35px] font-body font-[700] text-white md:text-[30px] sm:text-[26px]">
                    Join Our <span className='text-red'> Exclusive </span> Weight Loss Community!
                </h1>
                <div className="mt-2 mb-4 text-[20px] text-greywhite sm:text-[18px]">
                    <p>
                        Ready to lose weight, boost energy, and feel amazing after 50?
                    </p>
                    <p className='mt-2'>
                        Join our FREE Private Facebook Group for expert guidance, proven strategies, and a
                        supportive community—all tailored just for you!

                    </p>
                </div>
                <Link
                    to="https://www.facebook.com/groups/masteragontaolife"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <button
                        type="submit"
                        className="w-[12em] h-[2.5em] p-[6px] text-[24px] font-[500] text-greywhite mt-[2rem] bg-no-repeat 
                                    bg-[0.75em_0.07em] bg-[length:30px_115px] rounded-[10px] border-[2px] border-greywhite cursor-pointer 
                                    transition-all duration-300 hover:text-grey hover:bg-greywhite hover:border-greywhite 
                                    focus:outline-none transform flex flex-row 
                                    items-center justify-center md:text-[20px]"
                    >
                        <FaFacebookF className="inline-block text-[26px] group-hover:text-blue-600 mr-2 
                        transition-transform duration-300 ease-in-out md:text-[22px]" />
                        FACEBOOK GROUP
                    </button>
                </Link>
            </div>

            {/* Right Section: Image */}
            <div className="w-[35%] h-full flex justify-end lg:hidden">
                <img
                    src={mobile}
                    alt="mobile"
                    loading="lazy"
                    width={300}
                    height={300}
                    className="absolute right-[130px] bottom-0 shadow-sm xl:right-[60px] md:right-[20px]"
                />
            </div>
        </div>
    )
}

export default FacebookGroup