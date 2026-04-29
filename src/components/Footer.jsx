import React from 'react'

const Footer = () => {
    return (
        <>
            <div className='w-full text-[16px] px-[130px] py-[30px] bg-red flex flex-center justify-center 
                text-lightred xl:px-[60px] md:px-[20px] text-center md:text-[14px]'>
                {new Date().getFullYear()} &copy; | All Rights Reserved
            </div>
        </>
    )
}

export default Footer