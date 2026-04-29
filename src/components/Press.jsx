import React, { useState } from 'react';
import { TfiClose } from "react-icons/tfi";
import { heraldSection, southSection, napmaSection } from '../constants/index';
import { Link } from 'react-router-dom';
import { bgblack, enterprice, miami } from "../assets";

const Press = () => {
    const [showHeraldImg, setShowHeraldImg] = useState(false);
    const [showSouthImg, setShowSouthImg] = useState(false);
    const [showNapmaImg, setShowNapmaImg] = useState(false);
    const [selectedHeraldId, setSelectedHeraldId] = useState(null);
    const [selectedSouthId, setSelectedSouthId] = useState(null);
    const [selectedNapmaId, setSelectedNapmaId] = useState(null);

    const handleShowHeraldImg = (id) => {
        setSelectedHeraldId(id);
        setShowHeraldImg(true);
    };
    const handleShowSouthImg = (id) => {
        setSelectedSouthId(id);
        setShowSouthImg(true);
    };
    const handleShowNapmaImg = (id) => {
        setSelectedNapmaId(id);
        setShowNapmaImg(true);
    };

    return (
        <div className='relative w-full h-auto px-[130px] py-[80px] bg-no-repeat bg-cover
            xl:px-[60px] md:px-[20px] md:py-[60px] sm:py-[40px]'
            style={{ backgroundImage: `url(${bgblack})` }}>
            <div className='w-full h-auto flex flex-row items-start justify-between 
                md:flex-col'>
                <div className='w-[48%] h-full flex flex-col items-start justify-between md:w-full'>
                    <h1 className='text-[35px] text-white font-body font-[700] md:text-[30px] sm:text-[26px]'>Explore our <span className='text-red'> Press</span></h1>
                    <div className="w-full relative overflow-hidden bg-[#9b9b9b93] rounded-[6px]">
                        {/* Black Gradient Overlay */}
                        <div className="relative w-full h-full bg-gradient-to-b from-[#000000] to-transparent px-[2rem] py-[2rem]
                            sm:py-[1rem] sm:px-[1rem]">
                            <div className="relativew-full h-auto flex items-end justify-start">
                                <Link
                                    to="https://epodcastnetwork.com/perfect-balance-martial-arts-fitness-in-miami/"
                                    target="_blank"
                                    rel="noopener noreferrer">
                                    <img
                                        src={enterprice}
                                        alt="enterprice"
                                        loading="lazy"
                                        width={200}
                                        height={200}
                                        className='mr-[3rem]'
                                    />
                                </Link>
                                <Link
                                    to="https://communitynewspapers.com/south-miami-news/perfect-balance-martial-arts-and-fitness-presents-inaugural-chinese-new-year-festival-in-south-miami/"
                                    target="_blank"
                                    rel="noopener noreferrer">
                                    <img
                                        src={miami}
                                        alt="miami"
                                        loading="lazy"
                                        width={170}
                                        height={170}
                                    />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="w-[48%] relative overflow-hidden bg-[#e9e9e960] rounded-[6px] px-[2rem] py-[1rem] 
                    md:w-full md:mt-[3rem] sm:px-[1rem] sm:mt-[1.5rem]">
                    {/* Black Gradient Overlay */}
                    <div className="absolute inset-0 w-full h-full bg-gradient-to-b from-[#242424] to-transparent" />
                    <div className='relative'>
                        <div className='text-[20px] text-white font-body font-[600] underline underline-offset-8 
                            decoration-[#919191] sm:text-[18px]'>
                            Napma National Association
                        </div>
                        <div className='flex flex-row items-start mt-[2rem] ss:flex-wrap ss:gap-y-4 ss:items-center sm:mt-[1rem]
                            ms:flex-col ms:items-center'>
                            {napmaSection?.map((napma) => (
                                <div key={napma.id} className="relative flex justify-center items-center rounded-lg group mr-3">
                                    <div className='relative w-[9rem] h-[12rem] bg-greywhite p-3
                                        lg:w-[6rem] lg:h-[9rem] md:w-[9rem] md:h-[12rem] ss:w-[7.5rem] ss:h-[10rem] ms:w-[10rem] ms:h-auto'>
                                        <img src={napma.img} alt="napma" loading="lazy" className="w-full h-auto" />
                                        <div className='absolute bottom-0 left-0 w-full opacity-0 translate-y-full text-[14px] group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300'>
                                            <button onClick={() => handleShowNapmaImg(napma.id)} className="w-full py-[3px] bg-red text-greywhite text-center underline">
                                                View Full Pic
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    {showNapmaImg && (
                        <div className='fixed top-0 right-0 w-full min-h-full bg-black bg-opacity-75 z-20 flex items-center justify-center'>
                            <button onClick={() => setShowNapmaImg(false)} className='absolute top-3 right-6 text-white text-[35px] hover:text-zinc-400 transition duration-300 z-50'>
                                <TfiClose />
                            </button>
                            <div className='relative z-40 text-white text-center px-4 flex flex-col items-center'>
                                <img src={napmaSection.find(h => h.id === selectedNapmaId)?.img || ""} alt="napma" loading="lazy" className='max-w-full max-h-screen' />
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <div className='w-full flex items-start justify-between mt-[4rem]
                md:flex-col md:mt-[2rem] sm:mt-[1.5rem]'>
                <div className="w-[48%] relative overflow-hidden bg-[#e9e9e960] rounded-[6px] px-[2rem] py-[1rem] md:w-full sm:px-[1rem]">
                    {/* Black Gradient Overlay */}
                    <div className="absolute inset-0 w-full h-full bg-gradient-to-b from-[#242424] to-transparent" />
                    <div className='relative w-full'>
                        <h1 className='text-[20px] text-white font-body font-[600] underline underline-offset-8 
                            decoration-[#919191] sm:text-[18px]'>
                            Published by Somi South Miami
                        </h1>
                        <div className='flex flex-row items-start mt-[1.5rem] sm:flex-wrap sm:gap-y-4 ss:items-center sm:mt-[1rem]
                            ms:flex-col ms:items-center'>
                            {southSection?.map((south) => (
                                <div key={south.id} className="relative flex justify-center items-center rounded-lg group mr-3">
                                    <div className='relative w-[9rem] h-[12rem] bg-greywhite p-3
                                        lg:w-[6rem] lg:h-[9rem] md:w-[9rem] md:h-[12rem] ss:w-[7.5rem] ss:h-[10rem] ms:w-[10rem] ms:h-auto'>
                                        <img src={south.img} alt="south" loading="lazy" className="w-full h-auto" />
                                        <div className='absolute bottom-0 left-0 w-full opacity-0 translate-y-full text-[14px] group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300'>
                                            <button onClick={() => handleShowSouthImg(south.id)} className="w-full py-[3px] bg-red text-greywhite text-center underline">
                                                View Full Pic
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    {showSouthImg && (
                        <div className='fixed top-0 right-0 w-full min-h-full bg-black bg-opacity-75 z-20 flex items-center justify-center'>
                            <button onClick={() => setShowSouthImg(false)} className='absolute top-3 right-6 text-white text-[35px] hover:text-zinc-400 transition duration-300 z-50'>
                                <TfiClose />
                            </button>
                            <div className='relative z-40 text-white text-center px-4 flex flex-col items-center'>
                                <img src={southSection.find(h => h.id === selectedSouthId)?.img || ""} alt="south" loading="lazy" className='max-w-full max-h-screen' />
                            </div>
                        </div>
                    )}
                </div>

                <div className="w-[48%] relative overflow-hidden bg-[#e9e9e960] rounded-[6px] px-[2rem] py-[1rem] md:w-full md:mt-[2rem] sm:px-[1rem] sm:mt-[1.5rem]">
                    {/* Black Gradient Overlay */}
                    <div className="absolute inset-0 w-full h-full bg-gradient-to-b from-[#242424] to-transparent" />
                    <div className='relative w-full'>
                        <h1 className='text-[20px] text-white font-body font-[600] underline underline-offset-8 
                            decoration-[#919191] sm:text-[18px]'>
                            Published by The Miami Herald
                        </h1>
                        <div className='flex flex-row items-start mt-[1.5rem] sm:flex-wrap sm:gap-y-4 ss:items-center sm:mt-[1rem]
                            ms:flex-col ms:items-center'>
                            {heraldSection?.map((herald) => (
                                <div key={herald.id} className="relative flex justify-center items-center rounded-lg group mr-3">
                                    <div className='relative w-[9rem] h-[12rem] bg-greywhite p-3
                                        lg:w-[6rem] lg:h-[9rem] md:w-[9rem] md:h-[12rem] ss:w-[7.5rem] ss:h-[10rem] ms:w-[10rem] ms:h-auto'>
                                        <img src={herald.img} alt="herald" className="w-full h-auto" />
                                        <div className='absolute bottom-0 left-0 w-full opacity-0 translate-y-full text-[14px] group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300'>
                                            <button onClick={() => handleShowHeraldImg(herald.id)} className="w-full py-[3px] bg-red text-greywhite text-center underline">
                                                View Full Pic
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    {showHeraldImg && (
                        <div className='fixed top-0 right-0 w-full min-h-full bg-black bg-opacity-75 z-20 flex items-center justify-center'>
                            <button onClick={() => setShowHeraldImg(false)} className='absolute top-3 right-6 text-white text-[35px] hover:text-zinc-400 transition duration-300 lg:text-[26px] z-50'>
                                <TfiClose />
                            </button>
                            <div className='relative z-40 text-white text-center px-4 flex flex-col items-center'>
                                <img src={heraldSection.find(h => h.id === selectedHeraldId)?.img || ""} alt="herald" loading="lazy" className='max-w-full max-h-screen' />
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default Press