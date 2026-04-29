import React from 'react';
import { GrStatusGood } from "react-icons/gr";
import { servicebg } from '../assets';

const Whychoose = () => {
    return (
        <div className="w-full h-auto px-[130px] py-[80px] bg-no-repeat bg-cover
            xl:px-[60px] md:px-[20px] md:py-[60px] sm:py-[40px]"
            style={{ backgroundImage: `url(${servicebg})` }}>
            <h1 className="text-[35px] text-black text-center font-body font-[700] md:text-start 
                md:text-[30px] sm:text-[26px]">
                Why Choose <br className='hidden' />
                <span className='text-red'>Mindful</span> Master Agon?
            </h1>

            <div className='relative w-full grid grid-cols-2 grid-flow-row gap-8 mt-[3rem]
                md:grid-cols-1 md:mt-[2rem] sm:mt-[1.5rem]'>
                <div className="shadow-xl px-8 py-8 bg-white rounded-lg max-w-lg border-t-red border-t-[10px] 
                    md:max-w-full sm:px-5 sm:py-5">
                    <div className="flex justify-start">
                        <img
                            src="/muscle.gif"
                            alt="Muscle"
                            width={55}
                            height={55}
                            className="mb-3 sm:mb-2"
                        />
                    </div>
                    <h1 className="text-[25px] text-black font-body font-[600] mb-2 sm:text-[22px]">Redefine Aging</h1>
                    <p className="text-[18px] font-[500] mb-6 sm:text-[16px] sm:mb-4">
                        Specifically designed for 50+ individuals
                    </p>
                    <ul className="text-[18px] space-y-3 sm:text-[16px] sm:space-y-2">
                        <li className="flex flex-row items-start">
                            <GrStatusGood className="text-red text-xl mr-2" />
                            Boost muscle mass, mobility, and endurance
                        </li>
                        <li className="flex flex-row items-start">
                            <GrStatusGood className="text-red text-xl mr-2" />
                            Scientifically proven approach to biological re-aging
                        </li>
                    </ul>
                </div>
                <div className="shadow-xl px-8 py-8 bg-white rounded-lg max-w-lg border-t-red border-t-[10px] 
                    md:max-w-full sm:px-5 sm:py-5">
                    <div className="flex justify-start">
                        <img
                            src="/task.gif"
                            alt="Muscle"
                            width={60}
                            height={60}
                            className="mb-3 sm:mb-2"
                        />
                    </div>
                    <h1 className="text-[25px] text-black font-body font-[600] mb-2 sm:text-[22px]">Breakthrough Strategies</h1>
                    <p className="text-[18px] font-[500] mb-6 sm:text-[16px] sm:mb-4">
                        Our system combines precise exercises with three core strategies:
                    </p>
                    <ul className="text-lg space-y-3 sm:text-[16px] sm:space-y-2">
                        <li className="flex flex-row items-start">
                            <GrStatusGood className="text-red text-xl mr-2" />
                            Muscle activation
                        </li>
                        <li className="flex flex-row items-start">
                            <GrStatusGood className="text-red text-xl mr-2" />
                            Energy timing
                        </li>
                        <li className="flex flex-row items-start">
                            <GrStatusGood className="text-red text-xl mr-2" />
                            Consistent performance
                        </li>
                    </ul>
                </div>
                <div className="shadow-xl px-8 py-8 bg-white rounded-lg max-w-lg border-t-red border-t-[10px] 
                    md:max-w-full sm:px-5 sm:py-5">
                    <div className="flex justify-start">
                        <img
                            src="/mind.gif"
                            alt="Muscle"
                            width={50}
                            height={50}
                            className="mb-3 sm:mb-2"
                        />
                    </div>
                    <h1 className="text-[25px] text-black font-body font-[600] mb-2 sm:text-[22px]">Transform Your Performance</h1>
                    <ul className="text-[18px] space-y-3 sm:text-[16px] sm:space-y-2">
                        <li className="flex flex-row items-start">
                            <GrStatusGood className="text-red text-xl mr-2" />
                            Reduce stress
                        </li>
                        <li className="flex flex-row items-start">
                            <GrStatusGood className="text-red text-xl mr-2" />
                            Optimize mind-body recovery
                        </li>
                        <li className="flex flex-row items-start">
                            <GrStatusGood className="text-red text-xl mr-2" />
                            Potentially roll back biological aging by years
                        </li>
                    </ul>
                </div>
                <div className="shadow-xl px-8 py-8 bg-white rounded-lg max-w-lg border-t-red border-t-[10px] 
                    md:max-w-full sm:px-5 sm:py-5">
                    <div className="flex justify-start">
                        <img
                            src="/calendar.gif"
                            alt="Muscle"
                            width={50}
                            height={50}
                            className="mb-3 sm:mb-2"
                        />
                    </div>
                    <h1 className="text-[25px] text-black font-body font-[600] mb-2 sm:text-[22px]">Your Path to Vitality</h1>
                    <p className="text-[18px] font-[500] mb-6 sm:text-[16px] sm:mb-4">
                        Join a movement that goes beyond traditional workouts. With Mindful Master Agon, you'll:
                    </p>
                    <ul className="text-lg space-y-3 sm:text-[16px] sm:space-y-2">
                        <li className="flex flex-row items-start">
                            <GrStatusGood className="text-red text-xl mr-2" />
                            Maximize energy
                        </li>
                        <li className="flex flex-row items-start">
                            <GrStatusGood className="text-red text-xl mr-2" />
                            Enhance healing capabilities
                        </li>
                        <li className="flex flex-row items-start">
                            <GrStatusGood className="text-red text-xl mr-2" />
                            Achieve peak performance at any age
                        </li>
                    </ul>
                </div>
            </div>
            <div className="w-[70%] shadow-xl px-8 py-8 bg-white rounded-lg mt-8 border-t-red border-t-[10px] 
                md:w-full sm:px-5 sm:py-5">
                <div className="flex justify-start">
                    <img
                        src="/creativity.gif"
                        alt="Muscle"
                        width={50}
                        height={50}
                        className="mb-3 sm:mb-2"
                    />
                </div>
                <h1 className="text-[25px] text-black font-body font-[600] mb-2 sm:text-[22px]">The Science Behind the Transformation</h1>
                <p className="text-[18px] font-[500] mb-6 sm:text-[16px] sm:mb-4">
                    Backed by Harvard research, our approach isn't just another fitness program. We've developed a method that:
                </p>
                <ul className="text-lg space-y-3 sm:text-[16px] sm:space-y-2">
                    <li className="flex flex-row items-start">
                        <GrStatusGood className="text-red text-xl mr-2" />
                        Challenges the myth of age limitations
                    </li>
                    <li className="flex flex-row items-start">
                        <GrStatusGood className="text-red text-xl mr-2" />
                        Requires as little as 30 minutes daily
                    </li>
                    <li className="flex flex-row items-start">
                        <GrStatusGood className="text-red text-xl mr-2" />
                        Draws from tai chi, yoga, weight training, and mindset coaching
                    </li>
                </ul>
            </div>
        </div>
    )
}

export default Whychoose