import React from 'react'
import { herobackground, poster1 } from '../assets'

const About = () => {
    return (
        <div className='w-full h-auto bg-no-repeat bg-cover py-[80px] md:py-[60px] sm:py-[40px]'
            style={{ backgroundImage: `url(${herobackground})` }}>
            <div className='w-full px-[130px] xl:px-[60px] md:px-[20px]'>
                <div className='w-full text-center md:text-start'>
                    <h1 className='text-[35px] text-black font-body font-[700] md:text-[30px] sm:text-[26px]'>
                        Premier Leader in Innovative <br className='block sm:hidden' />
                        <span className='text-red'>Health</span> and
                        <span className='text-red'> Wellness</span> Solutions
                    </h1>
                    <p className="text-[26px] font-[500] leading-[45px] py-4 md:text-[24px] sm:text-[22px] sm:leading-[38px]">
                        Welcome to your ultimate destination for <br />
                        <span className="bg-red px-2 text-greywhite">Transformative Health</span> & <span className="bg-red px-2 text-greywhite">Wellness Coaching</span>
                    </p>
                    <p className="text-[24px] font-[500] leading-[40px] md:text-[22px] sm:text-[20px] sm:leading-[35px]">
                        I am<span className="font-[600] text-red"> Al</span> a <span className="font-[600] text-red">premier</span> leader in innovative
                        fitness and lifestyle solutions, dedicated to empowering affluent clients to
                        achieve extraordinary results efficiently.
                    </p>
                </div>
                <div className="relative w-full mt-10 flex flex-row items-start justify-between
                    md:flex-col-reverse">
                    <div className="w-[50%] text-[20px] lg:w-[60%] md:w-full md:mt-[1.5rem] sm:text-[18px]">
                        <p>Since 2001, I have successfully worked with thousands of satisfied clients. My programs have been implemented
                            at prestigious locations such as <span className="underline underline-offset-4 decoration-pink">Fisher Island,</span>
                            <span className="underline underline-offset-4 decoration-pink">Williams Island,</span> and
                            exclusive schools like <span className="underline underline-offset-4 decoration-pink">Gulliver and Carolton.</span>
                            I have also had the privilege of working with female artists at Sony and high-profile performers,
                            including collaborations with <span className="bg-pink px-[4px] rounded-[2px] font-semibold">Jackie Chan.</span></p>
                        <p className='mt-4'>I specialize in serving very busy executives and high-performing individuals who demand results in half the time.
                            Using a <span className="underline underline-offset-4 decoration-red font-[500]">scientifically-backed formula,</span> I
                            guarantee effective, sustainable outcomes, enabling you to maintain peak
                            performance and well-being amidst your demanding schedule.</p>
                    </div>
                    <div className="w-[35%] md:w-full block sm:hidden shadow-ss">
                        <img
                            src={poster1}
                            loading="lazy"
                            alt="poster1"
                        />
                    </div>
                    <div className="hidden sm:block shadow-ss">
                        <img
                            src={poster1}
                            loading="lazy"
                            alt="poster1"
                            width={250}
                            height={250}
                        />
                    </div>
                </div>
                <div className="text-[20px] mt-[4rem] sm:text-[18px] sm:mt-[2rem]">
                    <p>I am the creator of the <span className="bg-red text-white px-2 font-[600] rounded-[2px]">R.I.S.E.</span> method,
                        which stands for <span className="underline underline-offset-4 decoration-pink font-[500]">Resilience, Innovation, Strength, and Energy.</span>
                        This method combines key disciplines such as tailored</p>
                    <ul className='list-disc list-inside font-[600] mt-[1rem] leading-[38px]'>
                        <li>Fitness regimens</li>
                        <li>Mindful lifestyle practices</li>
                        <li>Flexibility training</li>
                        <li>Nutritional guidance</li>
                        <li>Ensuring comprehensive transformation</li>
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default About