import React, { useState } from 'react';
import { TfiClose } from "react-icons/tfi";
import { videoSection } from '../constants';
import LazyLoad from "react-lazyload";

const Press = () => {
    const [isVideoOpen, setIsVideoOpen] = useState(false);
    const [selectedVideo, setSelectedVideo] = useState(null);

    const handlePlayVideo = (video) => {
        setSelectedVideo(video);
        setIsVideoOpen(true);
    };

    const handleCloseVideo = () => {
        setIsVideoOpen(false);
        setSelectedVideo(null);
    };

    return (
        <div className="w-full px-[130px] xl:px-[60px] md:px-[20px]">
            <div className="relative w-full h-full">
                <h1 className="text-[35px] font-[600] text-black text-center md:text-[30px] sm:text-[26px] md:text-start">
                    Watch some <span className='text-red'>videos</span>
                </h1>
            </div>

            <div className="relative w-full mt-[2rem] grid grid-cols-3 gap-x-4 gap-y-10
                md:grid-cols-2 sm:grid-cols-1 sm:mt-[1rem] sm:gap-y-6">
                {videoSection.map((video) => (
                    <div key={video.id} className="relative flex items-center justify-center bg-red">
                        <LazyLoad height={200} offset={100}>
                            <video
                                id={`video-${video.id}`}
                                className="w-[18rem] h-[15rem] object-cover lg:h-[12rem] md:h-[14rem]"
                                poster={video.poster}
                                muted
                            >
                                <source src={video.film} type="video/mp4" />
                            </video>
                        </LazyLoad>
                        <div className="absolute inset-0 opacity-20 bg-black rounded-sm" />
                        <button
                            onClick={() => handlePlayVideo(video)}
                            className="absolute top-[50%] left-[50%] transform -translate-x-[50%] -translate-y-[50%] 
                            flex items-center justify-center w-[3rem] h-[3rem] bg-red rounded-full transition duration-300 hover:bg-black"
                        >
                            <span className="text-white text-[20px] font-bold">▶</span>
                        </button>
                    </div>
                ))}
            </div>

            {isVideoOpen && selectedVideo && (
                <div className="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-center justify-center">
                    <button
                        onClick={handleCloseVideo}
                        className="absolute top-6 right-8 text-white text-[35px] hover:text-stone-400 transition duration-300"
                    >
                        <TfiClose />
                    </button>
                    <div className="relative w-[60%] h-[70%] bg-black lg:w-[75%] lg:h-[70%] md:w-[80%] md:h-[60%] sm:h-[50%] ss:h-[40%]">
                        <video
                            src={selectedVideo.film}
                            controls
                            autoPlay
                            className="w-full h-full object-contain rounded-lg"
                        ></video>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Press;
