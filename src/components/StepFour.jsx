import React from "react";
import { useFormContext } from "react-hook-form";
import { IoIosWarning } from "react-icons/io";

const StepFour = () => {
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
                        <div className="bg-white p-6 rounded-md shadow-md">
                            <label className="block text-[14px] text-black font-medium mb-6">
                                8. Why is now the right time to start? <br />
                                <span className="text-grey font-light text-[13px]">(Check as many as you find important)</span>
                                <span className="text-red ml-1">*</span>
                            </label>
                            <div className="flex flex-col space-y-5">
                                <div className="flex items-center space-x-4">
                                    <label className="flex items-center">
                                        <input
                                            type="checkbox"
                                            name="timing"
                                            {...register("timing", { required: "This is a required question" })}
                                            value="I’m tired of feeling stuck—this is my time to take control."
                                            placeholder="Your email"
                                            className="text-[14px] mt-6h-4 w-4 border-gray cursor-pointer checked:text-red checked:border-red focus:ring-0 focus:ring-offset-0"
                                        />
                                        <span className="ml-2 text-[14px]">
                                            I’m tired of feeling stuck—this is my time to take control.
                                        </span>
                                    </label>
                                </div>
                                <div className="flex items-center space-x-4">
                                    <label className="flex items-center">
                                        <input
                                            type="checkbox"
                                            name="timing"
                                            {...register("timing", { required: "This is a required question" })}
                                            value="I want to feel alive again—healthy, strong, and unstoppable."
                                            className="h-4 w-4 border-gray cursor-pointer checked:text-red checked:border-red focus:ring-0 focus:ring-offset-0"
                                        />
                                        <span className="ml-2 text-[14px]">
                                            I want to feel alive again—healthy, strong, and unstoppable.
                                        </span>
                                    </label>
                                </div>
                                <div className="flex items-center space-x-4">
                                    <label className="flex items-center">
                                        <input
                                            type="checkbox"
                                            name="timing"
                                            {...register("timing", { required: "This is a required question" })}
                                            value="I want to enjoy my kids and grandkids with energy and joy."
                                            className="h-4 w-4 border-gray cursor-pointer checked:text-red checked:border-red focus:ring-0 focus:ring-offset-0"
                                        />
                                        <span className="ml-2 text-[14px]">
                                            I want to enjoy my kids and grandkids with energy and joy.
                                        </span>
                                    </label>
                                </div>
                                <div className="flex items-center space-x-4">
                                    <label className="flex items-center">
                                        <input
                                            type="checkbox"
                                            name="timing"
                                            {...register("timing", { required: "This is a required question" })}
                                            value="I refuse to wait any longer—I’m ready to reclaim my life."
                                            className="h-4 w-4 border-gray cursor-pointer checked:text-red checked:border-red focus:ring-0 focus:ring-offset-0"
                                        />
                                        <span className="ml-2 text-[14px]">
                                            I refuse to wait any longer—I’m ready to reclaim my life.
                                        </span>
                                    </label>
                                </div>
                            </div>
                            {errors.timing && (
                                <div className="text-red text-xs mt-3 flex items-center">
                                    <IoIosWarning className="mr-1" />
                                    {errors.timing.message}
                                </div>
                            )}
                        </div>

                        <div className="bg-white p-6 rounded-md shadow-md mt-6">
                            <label className="block text-[14px] text-black font-medium mb-6">
                                9. Do you view your health and lifestyle as a long-term investment, knowing we’re living longer than ever?
                                <span className="text-red ml-1">*</span>
                            </label>
                            <div className="flex flex-col space-y-5">
                                <div className="flex items-center space-x-4">
                                    <label className="flex items-center">
                                        <input
                                            type="radio"
                                            name="investment"
                                            {...register("investment", { required: "This is a required question" })}
                                            value="Absolutely."
                                            className="h-4 w-4 border-gray cursor-pointer checked:text-red checked:border-red focus:ring-0 focus:ring-offset-0"
                                        />
                                        <span className="ml-2 text-[14px]">
                                            Absolutely.
                                        </span>
                                    </label>
                                </div>
                                <div className="flex items-center space-x-4">
                                    <label className="flex items-center">
                                        <input
                                            type="radio"
                                            name="investment"
                                            {...register("investment", { required: "This is a required question" })}
                                            value="I think so , but I need to learn to make it my priority."
                                            className="h-4 w-4 border-gray cursor-pointer checked:text-red checked:border-red focus:ring-0 focus:ring-offset-0"
                                        />
                                        <span className="ml-2 text-[14px]">
                                            I think so , but I need to learn to make it my priority.
                                        </span>
                                    </label>
                                </div>
                                <div className="flex items-center space-x-4">
                                    <label className="flex items-center">
                                        <input
                                            type="radio"
                                            name="investment"
                                            {...register("investment", { required: "This is a required question" })}
                                            value="I’m starting to, but I haven’t fully committed yet."
                                            className="h-4 w-4 border-gray cursor-pointer checked:text-red checked:border-red focus:ring-0 focus:ring-offset-0"
                                        />
                                        <span className="ml-2 text-[14px]">
                                            I’m starting to, but I haven’t fully committed yet.
                                        </span>
                                    </label>
                                </div>
                                <div className="flex items-center space-x-4">
                                    <label className="flex items-center">
                                        <input
                                            type="radio"
                                            name="investment"
                                            {...register("investment", { required: "This is a required question" })}
                                            value="Not yet , but I want to learn."
                                            className="h-4 w-4 border-gray cursor-pointer checked:text-red checked:border-red focus:ring-0 focus:ring-offset-0"
                                        />
                                        <span className="ml-2 text-[14px]">
                                            Not yet , but I want to learn.
                                        </span>
                                    </label>
                                </div>
                            </div>
                            {errors.investment && (
                                <div className="text-red text-xs mt-3 flex items-center">
                                    <IoIosWarning className="mr-1" />
                                    {errors.investment.message}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StepFour;