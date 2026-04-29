import React from "react";
import {
    About, ApplyNow, BookCall, Ebook, FacebookGroup, Layout,
    ReviewContent, SocialMedia, Testimonials, Videos, Whychoose
}
    from "../components";
import { henry, hennry, aboutbackground, herobg, morgan } from "../assets";
import Press from "../components/Press";
import { Link } from "react-router-dom";
import { FaSpotify } from 'react-icons/fa';


function Home() {

    return (
        <>
            <main className='relative w-full'>

                <Layout>
                    <div className="relative w-full h-auto flex flex-col items-center justify-center bg-no-repeat bg-cover"
                        style={{ backgroundImage: `url(${herobg})` }}>
                        {/*<PopupForm />*/}

                        <div className="w-full h-full px-[200px] text-center py-[80px]
                                xl:px-[160px] lg:px-[120px] md:px-[90px] sm:px-[60px] ss:px-[30px] md:py-[60px] sm:py-[40px]">
                            <h1 className="text-[40px] text-black font-body font-[700] leading-[65px]
                                    lg:text-[35px] md:text-[30px] sm:text-[26px] lg:leading-[50px] md:leading-[45px] sm:leading-[40px]">
                                Unlock Your Body's <br className="hidden" /> Potential with <br />
                                <span className="text-red">Mindful Master Agon</span>
                            </h1>

                            <p className="text-[24px] text-center mt-[2rem] font-[500] leading-[45px]
                                    md:text-[22px] sm:text-[20px] sm:mt-[1.5rem]">
                                Are you ready to <span className="bg-pink px-[4px] rounded-[2px]">defy aging</span> and <span className="bg-pink px-[4px] rounded-[2px]">
                                    unleash your body's</span> true potential?
                            </p>

                            <p className="text-[26px] mt-8 text-center mx-auto font-medium leading-[45px] 
                                    md:text-[24px] sm:text-[22px] sm:leading-[40px] sm:mt-6">
                                <span className="font-semibold underline underline-offset-4 decoration-pink">
                                    Master Agon's </span>
                                revolutionary <span className="bg-red px-2 rounded-[3px] text-greywhite">
                                    50-year
                                </span> approach bridges Eastern wisdom and Western science to transform your <span className="underline underline-offset-4 decoration-red">
                                    fitness, strength & vitality.
                                </span>
                            </p>

                            <Link to={'/form'}>
                                <form>
                                    <input
                                        type="submit"
                                        value="APPLY NOW"
                                        className="h-[2.5em] px-[1em] pl-[2.25em] text-[24px] font-[600] text-[#696666] mt-[2rem] 
                                            bg-no-repeat bg-[url('https://i.imgur.com/Th606mh.png')] bg-[0.75em_0.07em] bg-[length:25px_95px] 
                                            rounded-[10px] border-[3px] border-red cursor-pointer transition-all duration-300 ease-in-out 
                                            hover:text-greywhite hover:bg-red hover:border-red hover:bg-[0.75em_bottom] focus:bg-[2em_-4em] 
                                            focus:outline-none md:text-[20px] md:bg-[0.60em_0.07em] md:bg-[length:22px_85px]"
                                    />
                                </form>
                            </Link>


                            <p className="text-[24px] text-center mb-8 font-[500] leading-[45px] mt-[4rem] 
                                    md:text-[22px] sm:text-[20px] md:mt-[2rem] sm:mt-[1.5rem] sm:leading-[40px]">
                                Are you a successful professional who's put your <span className="bg-pink px-[4px] rounded-[2px]">health</span> on the <span className="bg-pink px-[4px] rounded-[2px]">
                                    back burner</span> for too long?
                            </p>

                            <p className="text-[26px] text-center mx-auto my-4 font-[500] leading-[45px] 
                                    md:text-[24px] sm:text-[22px] sm:leading-[40px] sm:my-2">
                                It's never too late to take charge of your well-being and make a positive change. If you've found yourself
                                battling the effects of aging, such as a{" "}
                                <span className="underline underline-offset-4 decoration-pink">slower metabolism, decreased energy</span> levels,
                                <span className="underline underline-offset-4 decoration-pink"> menopausal symptoms,</span> and
                                <span className="underline underline-offset-4 decoration-pink">hormonal imbalances,</span> we understand the challenges you face.
                            </p>
                        </div>
                    </div>

                    <div className='relative w-full h-auto px-[130px] py-[80px] bg-no-repeat bg-cover flex flex-col justify-center
                            xl:px-[60px] md:px-[20px] md:py-[60px] sm:py-[50px]'
                        style={{ backgroundImage: `url(${aboutbackground})` }}>
                        <div className="relative w-full flex flex-row items-start justify-between z-10
                                md:flex-col-reverse">
                            <div className="w-[45%] text-[20px] text-greywhite
                                    lg:w-[55%] md:w-full md:mt-[1.5rem] sm:text-[18px]">
                                <p>But let me tell you about <span className="underline underline-offset-4 decoration-pink">Henry,
                                </span> A successful 72-year-old entrepreneur who thought he couldn't
                                    improve his health because of his age. He was <span className="underline underline-offset-4 decoration-red">350 pounds</span> and believed that weight loss and a healthier
                                    lifestyle were unachievable due to his <span className="bg-red px-[4px] rounded-[2px] text-greywhite">slower metabolism.</span> However, after joining our program, he's lost
                                    an incredible <span className="underline underline-offset-4 decoration-red"> 60 pounds,</span>
                                    <span className="underline underline-offset-4 decoration-pink"> significantly lowered his BMI,
                                    </span> and <span className="underline underline-offset-4 decoration-pink">improved his overall health.</span></p>
                            </div>
                            <div className="w-[40%] md:w-full">
                                <img
                                    src={henry}
                                    loading="lazy"
                                    alt="henry"
                                />
                            </div>
                        </div>
                        <div className="w-full my-[5rem] p-[2rem] flex flex-col items-center justify-center leading-[45px] border border-grey z-10
                                lg:px-[8px] lg:py-[10px] md:px-0 md:items-start md:py-0 md:border-none sm:my-[1rem]">
                            <p className="text-[26px] text-greywhite text-center md:text-start md:text-[24px] sm:text-[22px] sm:leading-[40px]">
                                Through our <span className="bg-red px-[4px] rounded-[2px] text-greywhite"> Mindful Body Mastery</span> program
                                we combine the wisdom of <span className="underline underline-offset-4 decoration-pink">Asian fitness </span>
                                practices like <span className="underline underline-offset-4 decoration-red">Yoga</span> and <span className="underline underline-offset-4 decoration-red">Tai</span> Chi with cutting-edge
                                Western technology to help you achieve a healthier and more vibrant life.
                            </p>
                            <Link to={'/form'}>
                                <form>
                                    <input
                                        type="submit"
                                        value="APPLY NOW"
                                        className="h-[2.5em] px-[1em] pl-[2.25em] text-[24px] font-[600] text-greywhite mt-[2rem] 
                                                bg-no-repeat bg-[url('https://i.imgur.com/Th606mh.png')] bg-[0.75em_0.07em] bg-[length:25px_95px] 
                                                rounded-[10px] border-[2px] border-greywhite cursor-pointer transition-all duration-300 ease-in-out 
                                                hover:text-greywhite hover:bg-red hover:border-red hover:bg-[0.75em_bottom] focus:bg-[2em_-4em] 
                                                focus:outline-none md:text-[20px] md:bg-[0.60em_0.07em] md:bg-[length:22px_85px]"
                                    />
                                </form>
                            </Link>
                        </div>
                        <div className="w-full flex flex-row items-start justify-between z-10
                                 md:flex-col">
                            <div className="w-[35%] md:w-full sm:hidden">
                                <img
                                    src={hennry}
                                    loading="lazy"
                                    alt="hennry"
                                />
                            </div>
                            <div className="w-[50%] text-[20px] text-greywhite lg:w-[60%] md:mt-[1.5rem] md:w-full">
                                <p>
                                    Don't let age hold you back - embrace the power of mindful living and transform your health.
                                </p>
                                <p className="mt-6">
                                    This message provides a real-life <span className="underline underline-offset-4 decoration-pink">success story </span>
                                    highlighting the transformation of someone who
                                    faced similar health challenges and overcame them with your program. It also emphasizes the unique
                                    blend of <span className="underline underline-offset-4 decoration-red">Eastern</span> and
                                    <span className="underline underline-offset-4 decoration-red"> Western </span>
                                    wellness practices that you offer, showcasing your expertise and holistic
                                    approach to health and wellness. This powerful message aims to inspire and motivate your potential clients
                                    to take action and prioritize their well-being.
                                </p>
                            </div>
                        </div>
                    </div>

                    <About />

                    <div className="relative w-full h-auto text-white px-[80px] py-[40px]
                            flex flex-col items-center justify-between bg-red
                            xl:px-[40px] md:px-[20px] md:py-[30px]">
                        {/* Main Content */}
                        <div className="w-[80%] text-[26px] font-normal text-center md:w-full md:text-[24px] sm:text-[22px]">
                            Join me to elevate your <span className="underline decoration-pink">health, </span>
                            <span className="underline decoration-pink">strength</span> &
                            <span className="underline decoration-pink"> confidence</span>. Experience the unparalleled benefits of expert coaching tailored to your unique needs.
                        </div>

                        {/* Buttons with Grid Layout */}
                        <div className="grid grid-cols-2 ss:grid-cols-1 gap-4 items-start mt-[1.6rem] sm:mt-[1rem]">
                            <ApplyNow />
                            <BookCall />
                        </div>
                    </div>

                    <Whychoose />

                    <div className="relative w-full h-auto text-white px-[80px] py-[40px]
                            flex flex-col items-center justify-between bg-red
                            xl:px-[40px] md:px-[20px] md:py-[30px]">
                        <div className="w-[80%] text-[26px] font-normal text-center md:w-full md:text-[24px] sm:text-[22px]">
                            It's time to prioritize a life of
                            <span className="font-[600] underline underline-offset-4 decoration-pink"> Balance, Energy, and Rejuvenation.</span> Your
                            journey to a more vibrant you.
                        </div>
                        <div className="mt-[1.6rem] sm:mt-[1rem]">
                            <ApplyNow />
                        </div>
                    </div>

                    <ReviewContent />

                    <div className="relative w-full h-auto text-white px-[80px] py-[40px]
                            flex flex-col items-center justify-between bg-red
                            xl:px-[40px] md:px-[20px] md:py-[30px]">
                        {/* Main Content */}
                        <div className="w-[80%] text-[26px] font-normal text-center md:w-full md:text-[24px] sm:text-[22px]">
                            Ready to transform your life <span className="underline decoration-pink">after 50?</span> Don’t let age slow you down! Claim your
                            <span className="underline decoration-pink"> free discovery call  </span>
                            now and take the first step toward weight loss, renewed energy, and vibrant health.
                        </div>

                        {/* Buttons with Grid Layout */}
                        <div className="mt-[1.6rem] sm:mt-[1rem]">
                            <BookCall />
                        </div>
                    </div>

                    <Press />

                    <div className="w-full relative overflow-hidden px-[130px] mt-[60px]
                         xl:px-[60px] md:px-[20px] md:mt-[60px] sm:mt-[40px]">
                        <div className="rounded-xl flex flex-col items-center p-[2rem]
                            border-4 border-double border-[#ec5353] bg-gradient-to-b 
                            from-[rgba(201,66,66,1)] to-[#8d1b1b] backdrop-blur-md">
                            <img
                                src={morgan}
                                loading="lazy"
                                alt="Pat Morgan Podcast"
                                width={130}
                                height={130}
                                className="rounded-full shadow-md z-40"
                            />
                            <h2 className="text-[30px] text-white font-body font-bold mb-2 mt-[1rem] md:text-[26px] sm:text-[24px] z-40">
                                Podcast with
                                <span className="text-white"> Pat Morgan</span>
                            </h2>
                            <p className="text-lightred text-[20px] leading-[35px] text-center sm:leading-[32px] sm:text-[18px] z-40">
                                My success philosophy is based on
                                <span className="underline underline-offset-4 decoration-greywhite font-semibold"> Mind, </span>
                                <span className="underline underline-offset-4 decoration-greywhite font-semibold"> Body, </span> and
                                <span className="underline underline-offset-4 decoration-greywhite font-semibold"> Spirit. </span>
                                In this podcast, I shared my background
                                in Martial Arts and a lifetime of mastering <span className="font-bold">
                                    how to turn a Negative into a Positive.</span> Be Inspired!
                            </p>
                            <a
                                href="https://creators.spotify.com/pod/show/pat-morgan/episodes/Master-Al-Agon---Turning-a-Negative-into-a-Positive-e1gu8d3"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-white text-grey w-[12rem] py-3 text-[20px] font-[500] rounded-[10px] mt-[1.5rem] group z-40
                                shadow-md hover:bg-black hover:text-greywhite transition-all duration-300 flex flex-row items-center justify-center"
                            >
                                <FaSpotify className="mr-3 text-grey group-hover:text-greywhite transition-all duration-300" />
                                LISTEN NOW
                            </a>
                        </div>

                    </div>

                    <Testimonials />

                    <div className="relative w-full h-auto text-white px-[80px] py-[40px]
                            flex flex-col items-center justify-between bg-red
                            xl:px-[40px] md:px-[20px] md:py-[30px]">
                        {/* Main Content */}
                        <div className="w-[90%] font-normal text-center md:w-full">
                            <h4 className="text-[28px] md:text-[26px] sm:text-[24px] font-medium">
                                Struggling with
                                <span className="underline decoration-pink"> Weight Gain</span>,
                                <span className="underline decoration-pink"> Low Energy</span> or
                                <span className="underline decoration-pink"> Hormonal Changes?</span>
                            </h4>
                            <p className="text-[24px] md:text-[22px] sm:text-[20px] mt-2">
                                You’re not alone! and it’s not too late to feel amazing again!
                                Schedule your FREE Consultation and discover how to reclaim your
                                strength, vitality, and confidence. Let’s start your transformation today!
                            </p>
                        </div>

                        {/* Buttons with Grid Layout */}
                        <div className="mt-[1.6rem] sm:mt-[1rem]">
                            <ApplyNow />
                        </div>
                    </div>

                    <FacebookGroup />

                    <Videos />

                    <Ebook />

                    <SocialMedia />

                </Layout>
            </main>
        </>
    )
}

export default Home