import React from "react";
import { useFormContext } from "react-hook-form";
import { IoIosWarning } from "react-icons/io";
import { Link } from "react-router-dom";
import { formImg, RedLogo } from "../assets";

const StepFive = () => {
    const { register, formState: { errors } } = useFormContext();

    return (
        <div className="relative w-full">
            <div className="relative w-full flex flex-col items-center justify-center">
                <div className="relative w-full pt-[2rem] md:pt-[3rem]">
                    <div className="relative bg-white p-6 rounded-sm shadow-md">
                        <div className="absolute top-0 right-0 w-full h-[10px] bg-red rounded-t-md" />
                        <h1 className="text-[20px] text-black font-bold mb-4">Apply for the Life Transformation Program</h1>
                        <p className="text-[14px] text-stone-700">
                            My coaching focuses on helping both man and women (over 50) overcome challenges, achieve hormonal balance,
                            and embrace lasting health and happiness. Please share your thoughts on the questions
                            below to help me understand how this program can personally benefit you.
                        </p>
                        <p className="text-red text-sm mt-3">* Indicates required question</p>
                    </div>
                    <div className="space-y-3 mt-6">

                        <div className="bg-white p-6 rounded-md shadow-md">
                            <label className="block text-[14px] text-black font-medium mb-6">
                                10. Have you ever invested in coaching before?
                                <span className="text-red ml-1">*</span>
                            </label>
                            <div className="flex items-center space-x-4">
                                <label className="flex items-center">
                                    <input
                                        type="radio"
                                        name="readiness"
                                        {...register("readiness", { required: "Please select an option" })}
                                        value="Yes"
                                        className="h-4 w-4 border-gray cursor-pointer checked:text-red checked:border-red focus:ring-0 focus:ring-offset-0"
                                    />
                                    <span className="ml-2 text-[14px] text-black leading-4">
                                        Yes
                                    </span>
                                </label>
                                <label className="flex items-center">
                                    <input
                                        type="radio"
                                        name="readiness"
                                        {...register("readiness", { required: "Please select an option" })}
                                        value="No"
                                        className="h-4 w-4 border-gray cursor-pointer checked:text-red checked:border-red focus:ring-0 focus:ring-offset-0"
                                    />
                                    <span className="ml-2 text-[14px] text-black leading-4">
                                        No
                                    </span>
                                </label>
                            </div>

                            {errors.readiness && (
                                <div className="text-red text-xs mt-3 flex items-center">
                                    <IoIosWarning className="mr-1" />
                                    {errors.readiness.message}
                                </div>
                            )}
                        </div>

                        <div className="bg-white p-6 rounded-md shadow-md">
                            <label className="block text-[14px] text-black font-medium mb-6">
                                11. Are you ready to book a zoom call on the booking page at
                            </label>
                            <div className="flex items-center space-x-4">
                                <span className="ml-2 text-[14px] text-black leading-4">
                                    <Link to={'https://calendly.com/masteragon126/discovery-call-with-al-agon'}
                                        className="text-blue-600 underline"
                                    >
                                        Book a call
                                    </Link>
                                </span>
                            </div>
                        </div>

                        <div className="bg-white p-6 rounded-md shadow-md">
                            <label className="block text-[14px] mb-6 text-stone-700">
                                <span className="font-[600] text-[16px] text-black">Thank You!</span> <br />
                                Thank you for completing these questions! They’ll help me support you better. I look forward
                                to our call, and if Zoom isn’t possible, I’ll reach out via the phone number you provided
                                <span className="text-red ml-1">*</span>
                            </label>
                        </div>

                        <div className="w-full bg-white p-6 rounded-md shadow-md">
                            <div className="w-full flex items-center justify-between mb-4">
                                <img
                                    src={RedLogo}
                                    alt="redlogo"
                                    loading="lazy"
                                    width={70}
                                    height={70}
                                />
                                <p className="text-[14px]">Speak Soon! |
                                    <span className="font-[600]"> Al Agon</span>
                                </p>
                            </div>
                            <img
                                src={formImg}
                                alt="formImg"
                                loading="lazy"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StepFive;