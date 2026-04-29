import React from "react";
import { useFormContext } from "react-hook-form";
import { IoIosWarning } from "react-icons/io";

const StepTwo = () => {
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
                        {/* First Question */}
                        <div className="bg-white p-6 rounded-md shadow-md">
                            <label className="block text-[14px] text-black font-medium mb-6">
                                4. How important is losing the weight right now?
                                <span className="text-red ml-1">*</span>
                            </label>
                            <div className="flex flex-col space-y-5">
                                <div className="flex items-center space-x-4">
                                    <label className="flex items-center">
                                        <input
                                            type="radio"
                                            name="healthPriority"
                                            {...register("healthPriority", { required: "This is a required question" })}
                                            value="Not very important right now."
                                            className="h-4 w-4 border-gray cursor-pointer checked:text-red checked:border-red focus:ring-0 focus:ring-offset-0"
                                        />
                                        <span className="ml-2 text-[14px]">
                                            Not very important right now.
                                        </span>
                                    </label>
                                </div>
                                <div className="flex items-center space-x-4">
                                    <label className="flex items-center">
                                        <input
                                            type="radio"
                                            name="healthPriority"
                                            {...register("healthPriority", { required: "This is a required question" })}
                                            value="Somewhat important, but not urgent."
                                            className="h-4 w-4 border-gray cursor-pointer checked:text-red checked:border-red focus:ring-0 focus:ring-offset-0"
                                        />
                                        <span className="ml-2 text-[14px]">
                                            Somewhat important, but not urgent.
                                        </span>
                                    </label>
                                </div>
                                <div className="flex items-center space-x-4">
                                    <label className="flex items-center">
                                        <input
                                            type="radio"
                                            name="healthPriority"
                                            {...register("healthPriority", { required: "This is a required question" })}
                                            value="Very important, I’m ready to take action."
                                            className="h-4 w-4 border-gray cursor-pointer checked:text-red checked:border-red focus:ring-0 focus:ring-offset-0"
                                        />
                                        <span className="ml-2 text-[14px]">
                                            Very important, I’m ready to take action.
                                        </span>
                                    </label>
                                </div>
                                <div className="flex items-center space-x-4">
                                    <label className="flex items-center">
                                        <input
                                            type="radio"
                                            name="healthPriority"
                                            {...register("healthPriority", { required: "This is a required question" })}
                                            value="Absolutely critical, this is a top priority."
                                            className="h-4 w-4 border-gray cursor-pointer checked:text-red checked:border-red focus:ring-0 focus:ring-offset-0"
                                        />
                                        <span className="ml-2 text-[14px]">
                                            Absolutely critical, this is a top priority.
                                        </span>
                                    </label>
                                </div>
                            </div>
                            {errors.healthPriority && (
                                <div className="text-red text-xs mt-3 flex items-center">
                                    <IoIosWarning className="mr-1" />
                                    {errors.healthPriority.message}
                                </div>
                            )}
                        </div>

                        {/* Second Question */}
                        <div className="bg-white p-6 rounded-md shadow-md">
                            <label className="block text-[14px] text-black font-medium mb-6">
                                5. Ask a successful person who’s achieved so much: Are you ready to transfer your focus and success to your health?
                                <span className="text-red ml-1">*</span>
                            </label>
                            <div className="flex flex-col space-y-5">
                                <div className="flex items-center space-x-4">
                                    <label className="flex items-center">
                                        <input
                                            type="radio"
                                            name="focusSuccess"
                                            {...register("focusSuccess", { required: "This is a required question" })}
                                            value="Yes, I want to make health my priority."
                                            className="h-4 w-4 border-gray cursor-pointer checked:text-red checked:border-red focus:ring-0 focus:ring-offset-0"
                                        />
                                        <span className="ml-2 text-[14px]">
                                            Yes, I want to make health my priority.
                                        </span>
                                    </label>
                                </div>
                                <div className="flex items-center space-x-4">
                                    <label className="flex items-center">
                                        <input
                                            type="radio"
                                            name="focusSuccess"
                                            {...register("focusSuccess", { required: "This is a required question" })}
                                            value="I want to start, but I’m concerned because I’ve failed in the past."
                                            className="h-4 w-4 border-gray cursor-pointer checked:text-red checked:border-red focus:ring-0 focus:ring-offset-0"
                                        />
                                        <span className="ml-2 text-[14px]">
                                            I want to start, but I’m concerned because I’ve failed in the past.
                                        </span>
                                    </label>
                                </div>
                                <div className="flex items-center space-x-4">
                                    <label className="flex items-center">
                                        <input
                                            type="radio"
                                            name="focusSuccess"
                                            {...register("focusSuccess", { required: "This is a required question" })}
                                            value="I’m considering it, but I’m concerned about the cost."
                                            className="h-4 w-4 border-gray cursor-pointer checked:text-red checked:border-red focus:ring-0 focus:ring-offset-0"
                                        />
                                        <span className="ml-2 text-[14px]">
                                            I’m considering it, but I’m concerned about the cost.
                                        </span>
                                    </label>
                                </div>
                                <div className="flex items-center space-x-4">
                                    <label className="flex items-center">
                                        <input
                                            type="radio"
                                            name="focusSuccess"
                                            {...register("focusSuccess", { required: "This is a required question" })}
                                            value="Not yet, but I know it’s something I have to do."
                                            className="h-4 w-4 border-gray cursor-pointer checked:text-red checked:border-red focus:ring-0 focus:ring-offset-0"
                                        />
                                        <span className="ml-2 text-[14px]">
                                            Not yet, but I know it’s something I have to do.
                                        </span>
                                    </label>
                                </div>
                            </div>
                            {errors.focusSuccess && (
                                <div className="text-red text-xs mt-3 flex items-center">
                                    <IoIosWarning className="mr-1" />
                                    {errors.focusSuccess.message}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StepTwo;
