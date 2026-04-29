import React from 'react';
import { Link } from 'react-router-dom';
import { FaRegCalendarDays } from "react-icons/fa6";

const BookCall = () => {
    return (
        <div>
            <Link
                to="https://calendly.com/masteragon126/discovery-call-with-al-agon"
                target="_blank"
                rel="noopener noreferrer"
            >
                <button
                    type="submit"
                    className="w-[9.3em] h-[2.5em] p-[5px] text-[24px] font-[500] text-greywhite rounded-[10px]
                        border-[2px] border-greywhite cursor-pointer transition-all duration-300
                        hover:bg-black hover:text-greywhite hover:border-black
                        flex flex-row items-center justify-center shadow-md md:text-[20px] md:w-[9em]"
                >
                    <FaRegCalendarDays className="inline-block text-[24px] mr-2 md:text-[22px]" />
                    BOOK A CALL
                </button>
            </Link>
        </div>

    )
}

export default BookCall