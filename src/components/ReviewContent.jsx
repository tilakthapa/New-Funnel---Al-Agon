import React from 'react';
import { danny1, elsidalia1, herobackground, jared1, jaylin1, madeline1, maritza1 } from '../assets';

const ReviewContent = () => {
    return (
        <div className='w-full px-[130px] py-[80px] xl:px-[60px] md:px-[20px] md:py-[60px] sm:py-[40px] bg-no-repeat bg-cover'
            style={{ backgroundImage: `url(${herobackground})` }}>
            <div className='text-center md:text-start'>
                <h1 className='text-[35px] text-black font-body font-[700] md:text-[30px] sm:text-[26px]'>
                    Trusted by <span className='text-red'>100's</span> of my clients
                </h1>
                <p className='text-[20px] my-2 sm:text-[18px]'>Take a look at what other clients are saying!</p>
            </div>
            <div className='relative w-full mt-[3rem] grid grid-cols-3 grid-flow-row gap-8 
                lg:grid-cols-1 sm:mt-[1.5rem]'>
                <div className='flex flex-col items-start px-[1.5rem] py-[3rem] shadow-lg sm:py-[2rem] rounded-sm bg-white'>
                    <div className='flex flex-col items-start'>
                        <div className="flex flex-row items-center">
                            <div className='w-[50px] h-[50px] bg-red rounded-full bg-no-repeat bg-cover'
                                style={{ backgroundImage: `url(${jared1})` }} />
                            <h1 className='text-[22px] font-body font-[500] ml-2 underline underline-offset-4 sm:text-[18px]'>Jared Akers</h1>
                        </div>
                        <div className='mt-4'>
                            <p>
                                "I've been looking for someone to help me better myself and gain confidence but could not match
                                up with someone that I trusted, believed in me, and knew would not leave me.
                            </p>
                            <p className='my-4'>
                                I came across Master Agon in a rough time in both my personal and business life.
                                During the short time I've been working with him has brought clarity, more confidence,
                                stability, and a clear direction on where to go.
                            </p>
                            <p>
                                I know that I can trust him with things that I say and do and also has proven to lift me up and
                                redirect me in a good way when things are not going how they should! I'm excited and blessed to
                                see where the next 90 days takes myself, my family, and the success that is coming!"
                            </p>
                        </div>
                    </div>
                    <div className='flex flex-col items-start mt-[4rem] sm:mt-[2.5rem]'>
                        <div className="flex flex-row items-center">
                            <div className='w-[50px] h-[50px] bg-red rounded-full bg-no-repeat bg-cover'
                                style={{ backgroundImage: `url(${jaylin1})` }} />
                            <h1 className='text-[22px] font-body font-[500] ml-2 underline underline-offset-4 sm:text-[18px]'>Jaylin</h1>
                        </div>
                        <div className='mt-4'>
                            <p>
                                "I was a body builder. Master Agon's energy challenge and weight loss. I learned I've been doing it all wrong,
                                it was at another level.</p>
                            <p className='mt-4'>
                                I learned about muscle activation my muscles were so sore after 1st set! It makes
                                sense I was exhausted but it felt good!"
                            </p>
                        </div>
                    </div>
                </div>
                <div className='flex flex-col items-start px-[1.5rem] py-[3rem] bg-red shadow-lg text-greywhite sm:py-[2rem] rounded-sm'>
                    <div className='flex flex-col items-start'>
                        <div className="flex flex-row items-center">
                            <div className='w-[50px] h-[50px] bg-white rounded-full bg-no-repeat bg-cover'
                                style={{ backgroundImage: `url(${madeline1})` }} />
                            <h1 className='text-[22px] font-body font-[500] ml-2 underline underline-offset-4 text-white sm:text-[18px]'>Madeline Illa</h1>
                        </div>
                        <div className='mt-4'>
                            <p>
                                "When I first started working with Al, I was recuperating from a knee replacement surgery and
                                was very uncertain of my ability to exercise. Al Agon, has helped me overcome fear of injury,
                                assisted me with realizing my potential that I did not realize I had. As a result,
                                I became more confident about my workout and incorporated a routine, something that I never really
                                had with exercise.</p>
                            <p className='my-4'>
                                I gained muscle overall, but especially on the legs and glutes which I never believed it was possible
                                at my age, lost 10 pounds and look younger!
                            </p>
                            <p>
                                He's truly a master at his skill as his program incorporates mental, physical and spiritual."
                            </p>
                        </div>
                    </div>
                    <div className='flex flex-col items-start mt-[4rem] sm:mt-[2.5rem]'>
                        <div className="flex flex-row items-center">
                            <div className='w-[50px] h-[50px] bg-white rounded-full bg-no-repeat bg-cover'
                                style={{ backgroundImage: `url(${danny1})` }} />
                            <h1 className='text-[22px] font-body font-[500] ml-2 underline underline-offset-4 text-white sm:text-[18px]'>Danny Chala</h1>
                        </div>
                        <div className='mt-4'>
                            <p>
                                "I was super skeptical about a 24 - minute workout. I have to admit, after 30 years of working out
                                and playing sports, how could I possibly get results in such a short time? But wow - I couldn’t
                                believe the difference it made!</p>
                            <p className='mt-4'>
                                Not only did I get leaner and stronger, but my confidence skyrocketed -
                                in my job and in social situations."
                            </p>
                        </div>
                    </div>
                </div>
                <div className='flex flex-col items-start px-[1.5rem] py-[3rem] bg-white shadow-lg sm:py-[2rem] rounded-sm'>
                    <div className='flex flex-col items-start'>
                        <div className="flex flex-row items-center">
                            <div className='w-[50px] h-[50px] bg-red rounded-full bg-no-repeat bg-cover'
                                style={{ backgroundImage: `url(${maritza1})` }} />
                            <h1 className='text-[22px] font-body font-[500] ml-2 underline underline-offset-4 sm:text-[18px]'>Maritza</h1>
                        </div>
                        <div className='mt-4'>
                            <p>
                                "In 2007; I contacted Al because I had started to gain weight and became depressed.</p>
                            <p className='my-4'>
                                As a ballet dancer I had always stayed in shape with very little to no exercise,
                                but by my mid 40s I had lost discipline and I was reluctant to change my bad habits.
                            </p>
                            <p>
                                Since training with Al, I've lost a considerable amount of weight (20 lbs. to be exact) and the confidence
                                I acquired as a result, landed me a job as an Assistant Executive Producer at a Television Company."
                            </p>
                        </div>
                    </div>
                    <div className='flex flex-col items-start mt-[4rem] sm:mt-[2.5rem]'>
                        <div className="flex flex-row items-center">
                            <div className='w-[50px] h-[50px] bg-red rounded-full bg-no-repeat bg-cover'
                                style={{ backgroundImage: `url(${elsidalia1})` }} />
                            <h1 className='text-[22px] font-body font-[500] ml-2 underline underline-offset-4 sm:text-[18px]'>Elsidalia</h1>
                        </div>
                        <div className='mt-4'>
                            <p>
                                "Im super excited about this type of training! It's helping me with all my goals! It's helping me with
                                some of my few injuries.</p>
                            <p className='my-4'>
                                I am working on my overall strength, agility, flexibility and love that I can do this through Asian exercises.
                            </p>
                            <p>
                                Tai Chi and Yoga-like power Training in order to feel great, better
                                myself abs get stronger. I'm able to empty my mind and relax while attaining fitness results."
                            </p>
                            <p className='mt-4'>I feel super healthy and leave every session stronger!</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ReviewContent