import React, { useEffect, useState } from 'react';
import { GoArrowUp } from "react-icons/go";


const GoToTop = () => {
    const [isVisible, setIsVisible] = useState(false);

    const goToBtn = () => {
        window.scrollTo({ top: 0, left: 0, behavior: 'smooth' })
    }

    const listenToScroll = () => {
        let heightToHidden = 250;
        const winScroll =
            document.body.scrollTop || document.documentElement.scrollTop;

        if (winScroll > heightToHidden) {
            setIsVisible(true);
        } else {
            setIsVisible(false);
        }
    }

    useEffect(() => {
        const handleScroll = () => {
            listenToScroll();
            clearTimeout(handleScroll.timeoutId);
            handleScroll.timeoutId = setTimeout(() => setIsVisible(false), 2000); // Hide button after 2 seconds of inactivity
        };

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener('scroll', handleScroll);
            clearTimeout(handleScroll.timeoutId);
        };
    }, []);

    return (
        <button
            type='button'
            className='fixed bottom-[3rem] right-[2rem] sm:bottom-[2rem] ss:bottom-[1.5rem] sm:right-[1rem] z-40'
            style={{ display: isVisible ? 'block' : 'none' }}
        >
            {isVisible && (
                <div className='w-[2.4rem] h-[2.4rem] bg-red flex items-center justify-center rounded-full 
                    shadow-xl hover:bg-blackred duration-300 md:w-[2rem] md:h-[2rem]'
                    onClick={(goToBtn)}>
                    <GoArrowUp className='text-white animate-bounce text-[20px] md:text-[16px] ss:text-[12px]' />
                </div>
            )}
        </button>
    )
}

export default GoToTop