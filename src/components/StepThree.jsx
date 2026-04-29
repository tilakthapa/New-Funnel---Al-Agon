import React from "react";
import { useFormContext } from "react-hook-form";
import { IoIosWarning } from "react-icons/io";

const StepThree = () => {
    const { register, formState: { errors } } = useFormContext();

    return (
        <div className="relative w-full">
            <div className="relative w-full flex flex-col items-center justify-center">
                <div className="relative w-full pt-[2rem] md:pt-[3rem]">
                    <div className="relative bg-white p-6 rounded-sm shadow-md">
                        <div className="absolute top-0 right-0 w-full h-[10px] bg-red rounded-t-md" />
                        <h1 className="text-2xl text-black font-bold mb-4">Apply for the Life Transformation Program</h1>
                        <p className="text-red text-sm mt-3">* Indicates required question</p>
                    </div>
                    <div className="space-y-3 mt-6">
                        {/* Consent */}
                        <div className="bg-white p-6 rounded-md shadow-md">
                            <label className="block text-[14px] text-black font-medium mb-6">
                                6. What is your primary health or fitness goal right now? <br />
                                <span className="text-grey font-light text-[13px]">(Check as many as you find important)</span>
                                <span className="text-red ml-1">*</span>
                            </label>
                            <div className="flex flex-col space-y-5">
                                <div className="flex items-center space-x-4">
                                    <label className="flex items-center">
                                        <input
                                            type="checkbox"
                                            name="goals"
                                            {...register("goals", { required: "This is a required question" })}
                                            value="Losing 10-30 pounds and keeping it off"
                                            className="h-4 w-4 border-gray cursor-pointer checked:text-red checked:border-red focus:ring-0 focus:ring-offset-0"
                                        />
                                        <span className="ml-2 text-[14px]">
                                            Losing 10-30 pounds and keeping it off
                                        </span>
                                    </label>
                                </div>
                                <div className="flex items-center space-x-4">
                                    <label className="flex items-center">
                                        <input
                                            type="checkbox"
                                            name="goals"
                                            {...register("goals", { required: "This is a required question" })}
                                            value="Building strength, energy, and stamina"
                                            className="h-4 w-4 border-gray cursor-pointer checked:text-red checked:border-red focus:ring-0 focus:ring-offset-0"
                                        />
                                        <span className="ml-2 text-[14px]">
                                            Building strength, energy, and stamina
                                        </span>
                                    </label>
                                </div>
                                <div className="flex items-center space-x-4">
                                    <label className="flex items-center">
                                        <input
                                            type="checkbox"
                                            name="goals"
                                            {...register("goals", { required: "This is a required question" })}
                                            value="Feeling younger and more confident in my body"
                                            className="h-4 w-4 border-gray cursor-pointer checked:text-red checked:border-red focus:ring-0 focus:ring-offset-0"
                                        />
                                        <span className="ml-2 text-[14px]">
                                            Feeling younger and more confident in my body
                                        </span>
                                    </label>
                                </div>
                                <div className="flex items-center space-x-4">
                                    <label className="flex items-center">
                                        <input
                                            type="checkbox"
                                            name="goals"
                                            {...register("goals", { required: "This is a required question" })}
                                            value="Creating a sustainable, healthy lifestyle"
                                            className="h-4 w-4 border-gray cursor-pointer checked:text-red checked:border-red focus:ring-0 focus:ring-offset-0"
                                        />
                                        <span className="ml-2 text-[14px]">
                                            Creating a sustainable, healthy lifestyle
                                        </span>
                                    </label>
                                </div>
                            </div>
                            {errors.goals && (
                                <div className="text-red text-xs mt-3 flex items-center">
                                    <IoIosWarning className="mr-1" />
                                    {errors.goals.message}
                                </div>
                            )}
                        </div>

                        {/* Consent */}
                        <div className="bg-white p-6 rounded-md shadow-md">
                            <label className="block text-[14px] text-black font-medium mb-6">
                                7. Why is achieving your health and fitness goals important to you? <br />
                                <span className="text-grey font-light text-[13px]">(Check as many as you find important)</span>
                                <span className="text-red ml-1">*</span>
                            </label>
                            <div className="flex flex-col space-y-5">
                                <div className="flex items-center space-x-4">
                                    <label className="flex items-center">
                                        <input
                                            type="checkbox"
                                            name="reasons"
                                            {...register("reasons", { required: "This is a required question" })}
                                            value="To have more energy for family, work, and life"
                                            className="h-4 w-4 border-gray cursor-pointer checked:text-red checked:border-red focus:ring-0 focus:ring-offset-0"
                                        />
                                        <span className="ml-2 text-[14px]">
                                            To have more energy for family, work, and life
                                        </span>
                                    </label>
                                </div>
                                <div className="flex items-center space-x-4">
                                    <label className="flex items-center">
                                        <input
                                            type="checkbox"
                                            name="reasons"
                                            {...register("reasons", { required: "This is a required question" })}
                                            value="To feel confident and comfortable in my own skin"
                                            className="h-4 w-4 border-gray cursor-pointer checked:text-red checked:border-red focus:ring-0 focus:ring-offset-0"
                                        />
                                        <span className="ml-2 text-[14px]">
                                            To feel confident and comfortable in my own skin
                                        </span>
                                    </label>
                                </div>
                                <div className="flex items-center space-x-4">
                                    <label className="flex items-center">
                                        <input
                                            type="checkbox"
                                            name="reasons"
                                            {...register("reasons", { required: "This is a required question" })}
                                            value="To prevent future health issues and stay active"
                                            className="h-4 w-4 border-gray cursor-pointer checked:text-red checked:border-red focus:ring-0 focus:ring-offset-0"
                                        />
                                        <span className="ml-2 text-[14px]">
                                            To prevent future health issues and stay active
                                        </span>
                                    </label>
                                </div>
                                <div className="flex items-center space-x-4">
                                    <label className="flex items-center">
                                        <input
                                            type="checkbox"
                                            name="reasons"
                                            {...register("reasons", { required: "This is a required question" })}
                                            value="To set a positive example for those I care about"
                                            className="h-4 w-4 border-gray cursor-pointer checked:text-red checked:border-red focus:ring-0 focus:ring-offset-0"
                                        />
                                        <span className="ml-2 text-[14px]">
                                            To set a positive example for those I care about
                                        </span>
                                    </label>
                                </div>
                            </div>
                            {errors.reasons && (
                                <div className="text-red text-xs mt-3 flex items-center">
                                    <IoIosWarning className="mr-1" />
                                    {errors.reasons.message}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StepThree;


