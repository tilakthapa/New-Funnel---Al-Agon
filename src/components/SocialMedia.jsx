import React from 'react';
import { FaLinkedinIn, FaYoutube } from 'react-icons/fa';
import { FaFacebookF } from "react-icons/fa6";
import { BiLogoInstagramAlt } from "react-icons/bi";
import { IoLogoTiktok } from "react-icons/io5";

const SocialMedia = () => {
    return (
        <div className="w-full mb-[50px] md:mb-[40px] sm:mb-[30px]">
            <h1 className="text-[30px] px-[130px] text-black font-body font-[600] text-center
                xl:px-[60px] md:px-[20px] md:text-[24px] sm:text-[22px]">
                Find Me on <span className='text-red'>Social Media</span>
            </h1>
            <div className="flex flex-row items-center justify-center space-x-4 mt-4 md:space-x-2 md:mt-2">
                {/* Social Media Icons */}
                {[
                    { Icon: FaFacebookF, link: "https://www.facebook.com/al.agon.7" },
                    { Icon: BiLogoInstagramAlt, link: "https://www.instagram.com/alagon126/" },
                    { Icon: FaYoutube, link: "https://www.youtube.com/@perfectbalancemiami1" },
                    { Icon: FaLinkedinIn, link: "https://www.linkedin.com/in/al-agon-ab20a811/?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app&fbclid=IwAR30qQl84zEbMX27ueHqdRYHWy-uY24xeEP_RGqFGU50oaYuUh8A54hjSb8" },
                    { Icon: IoLogoTiktok, link: "https://www.tiktok.com/@alagonfit?is_from_webapp=1&sender_device=pc" }  // TikTok link
                ].map(({ Icon, link }, index) => (
                    <a
                        key={index}
                        href={link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-black p-3 border rounded-[4px] shadow-lg hover:bg-black 
                        hover:text-greywhite transition-all duration-300 cursor-pointer md:p-2 md:rounded-[2px] sm:p-[7px]"
                    >
                        <Icon className="text-[20px] md:text-[16px] sm:text-[14px]" />
                    </a>
                ))}
            </div>
        </div>
    )
}

export default SocialMedia;
