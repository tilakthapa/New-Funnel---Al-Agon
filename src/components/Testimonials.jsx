import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules'; // Added Pagination
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination'; // Pagination styles
import { testimonial } from '../constants/index';
import { SlArrowRight } from "react-icons/sl";
import { Link } from 'react-router-dom';
import { bgbook } from '../assets';

const Testimonials = () => {
    return (
        <div className="relative w-full px-[130px] flex items-center justify-between my-[80px]
            xl:px-[60px] md:px-[20px] lg:flex-col lg:items-start md:my-[60px] sm:my-[40px]">
            {/* Left Section */}
            <div className='relative w-[35%] lg:w-full'>
                <h1 className='text-[35px] text-black font-body font-[700] pb-[10px] md:text-[30px] sm:text-[26px] sm:pb-[6px]'>
                    From Then to Now:
                    <span className='text-red'> Transformations!</span>
                </h1>
                <p className='text-[20px] sm:text-[18px]'>
                    See how clients over 50 have shed weight and embraced change, growth, and inspiration
                </p>
                <Link to={'/form'}>
                    <form>
                        <input
                            type="submit"
                            value="APPLY NOW"
                            className="w-[9.3em] pl-[1.5em] h-[2.5em] text-[24px] font-[500] text-[#696666] mt-[2rem] sm:mt-[1rem]
                                bg-no-repeat bg-[url('https://i.imgur.com/Th606mh.png')] bg-[0.75em_0.07em] bg-[length:25px_95px] 
                                rounded-[10px] border-[2px] border-red cursor-pointer transition-all duration-300 ease-in-out 
                                hover:text-greywhite hover:bg-red hover:border-red hover:bg-[0.75em_bottom] focus:bg-[2em_-4em] 
                                focus:outline-none md:text-[20px] md:bg-[0.60em_0.07em] md:bg-[length:22px_85px] md:w-[9em]"
                        />
                    </form>
                </Link>
                <div className='mt-[4rem] text-[22px] text-white flex flex-row items-center lg:hidden'>
                    <button
                        className="w-[50px] h-[50px] border-[2px] border-red rounded-full hover:bg-red group
                                    duration-500 focus:outline-none flex items-center justify-center"
                        id="prev-slide"
                    >
                        <SlArrowRight className='text-[22px] text-red group-hover:text-greywhite rotate-180' />
                    </button>
                    <button
                        className="w-[50px] h-[50px] border-[2px] border-red rounded-full hover:bg-red group
                                    duration-500 focus:outline-none flex items-center justify-center ml-4"
                        id="next-slide"
                    >
                        <SlArrowRight className='text-[22px] text-red group-hover:text-greywhite' />
                    </button>
                </div>
            </div>

            {/* Right Section */}
            <div className="relative w-[60%] overflow-hidden bg-[#ffdfdf] shadow-md bg-no-repeat bg-cover
                lg:w-full lg:mt-[2.5rem]"
                style={{ backgroundImage: `url(${bgbook})` }}>
                <Swiper
                    modules={[Navigation, Autoplay, Pagination]} // Added Pagination module
                    navigation={{
                        prevEl: '#prev-slide',
                        nextEl: '#next-slide',
                    }}
                    autoplay={{
                        delay: 9000,
                        disableOnInteraction: false,
                    }}
                    pagination={{ clickable: true }} // Added pagination
                    loop={true}
                    className="w-full "
                >
                    {testimonial.map((review) => (
                        <SwiperSlide key={review.id}>
                            <div className="w-full h-full px-[40px] py-[30px] flex items-center md:px-[20px]">
                                <div className='w-full h-full flex flex-row items-start 
                                    md:flex-col'>
                                    <div className='w-[50%] h-full mr-6 md:w-full'>
                                        <img
                                            src={review.img}
                                            alt="testimonials image"
                                            loading="lazy"
                                            className="w-full h-auto rounded-lg transform group-hover:scale-105 transition duration-500"
                                        />
                                    </div>
                                    <div className='relative w-[50%] h-full flex flex-col items-start justify-start md:w-full md:mt-[1.5rem]'>
                                        <img
                                            src={review.icon}
                                            alt="review icon"
                                            loading="lazy"
                                            width={25}
                                            height={25}
                                            className='absolute top-0 left-2 opacity-60 rotate-180'
                                        />
                                        <p className="text-[16px] italic font-[400] my-2 text-stone-800 leading-relaxed pt-[1.5rem]">
                                            "{review.message}"
                                        </p>
                                        <span className='text-[18px] font-body font-[600] text-stone-700 underline underline-offset-2'>
                                            {review.name}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </div>
    );
};

export default Testimonials;
