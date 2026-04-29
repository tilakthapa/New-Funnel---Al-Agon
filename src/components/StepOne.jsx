import React from "react";
import { useFormContext } from "react-hook-form";
import { IoIosWarning } from "react-icons/io";

const StepOne = () => {
    const { register, formState: { errors } } = useFormContext();

    return (
        <div className="relative w-full">
            <div className="relative w-full flex flex-col items-center justify-center">
                <div className="relative w-full pt-[2rem] md:pt-[3rem]">
                    <div className="relative bg-white p-6 rounded-md shadow-md">
                        <div className="absolute top-0 right-0 w-full h-[10px] bg-red rounded-t-md" />
                        <h1 className="text-[20px] text-black font-bold mb-4">Apply for the Life Transformation Program</h1>
                        <p className="text-[14px]">
                            Thank you for completing this form. It helps me prepare to assist you better.
                            Once done, you can book a call or request contact.
                        </p>
                        <p className="text-red text-sm mt-3">* Indicates required question</p>
                    </div>
                    <div className="space-y-3 mt-6">
                        {/* Name */}
                        <div className="bg-white p-6 rounded-md shadow-md">
                            <label htmlFor="name" className="block text-sm text-black font-medium">
                                1. Name <span className="text-red">*</span>
                            </label>
                            <input
                                type="text"
                                name="name"
                                {...register("name", { required: "Name is required" })}
                                placeholder="Your full name"
                                className={`text-[14px] mt-6 block w-[20rem] border-0 border-b-[1.5px] sm:w-[15rem] xs:w-[12rem] ${errors.name
                                    ? "border-red"
                                    : "border-gray focus:border-blue-500"
                                    } focus:outline-none`}
                            />
                            {errors.name && (
                                <div className="text-red text-xs mt-3 flex items-center">
                                    <IoIosWarning className="mr-1" />
                                    {errors.name.message}
                                </div>
                            )}
                        </div>

                        {/* Email */}
                        <div className="bg-white p-6 rounded-md shadow-md">
                            <label htmlFor="email" className="block text-sm text-black font-medium">
                                2. Email <span className="text-red">*</span>
                            </label>
                            <input
                                type="email"
                                name="email"
                                {...register("email", {
                                    required: "Email is required",
                                    pattern: { value: /\S+@\S+\.\S+/, message: "Must be a valid email" },
                                })}
                                placeholder="Your email"
                                className={`text-[14px] mt-6 block w-[20rem] border-0 border-b-[1.5px] sm:w-[15rem] xs:w-[12rem] ${errors.email
                                    ? "border-red"
                                    : "border-gray focus:border-blue-500"
                                    } focus:outline-none`}
                            />
                            {errors.email && (
                                <div className="text-red text-xs mt-3 flex items-center">
                                    <IoIosWarning className="mr-1" />
                                    {errors.email.message}
                                </div>
                            )}
                        </div>

                        {/* Number */}
                        <div className="bg-white p-6 rounded-md shadow-md">
                            <label htmlFor="number" className="block text-sm text-black font-medium">
                                3. Number <span className="text-red">*</span>
                            </label>
                            <input
                                type="tel"
                                name="number"
                                {...register("number", { required: "Number is required" })}
                                placeholder="Your number"
                                className={`text-[14px] mt-6 block w-[20rem] border-0 border-b-[1.5px] sm:w-[15rem] xs:w-[12rem] ${errors.number
                                    ? "border-red"
                                    : "border-gray focus:border-blue-500"
                                    } focus:outline-none`}
                            />
                            {errors.number && (
                                <div className="text-red text-xs mt-3 flex items-center">
                                    <IoIosWarning className="mr-1" />
                                    {errors.number.message}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StepOne;

