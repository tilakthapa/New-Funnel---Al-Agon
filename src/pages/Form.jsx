import React, { useState } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { Layout, StepOne, StepTwo, StepThree, StepFour, StepFive, SocialMedia } from "../components";
import { IoIosArrowBack } from "react-icons/io";

const Form = () => {
    const [formData, setFormData] = useState({});
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');
    const [step, setStep] = useState(1);
    const [showModal, setShowModal] = useState(false);
    const methods = useForm({ mode: "onTouched" });

    const handleCustomSubmit = () => {
        setIsSubmitted(true);

        const formEl = document.querySelector("form");
        const formDataObject = new FormData(formEl);
        Object.keys(formData).forEach((key) => {
            formDataObject.append(key, formData[key]); // Append all accumulated data to FormData
        });

        fetch("https://script.google.com/macros/s/AKfycbzp7PC_jolc3dOOztF0kc4_KYV2o78ZaiPCgtHT17frcLE7J1g_kRcoElDisv0gZdk4/exec", {
            method: "POST",
            body: formDataObject,
        })
            .then((res) => res.json())
            .then((data) => {
                setSuccessMessage(data.message);
                formEl.reset();
                setTimeout(() => {
                    setIsSubmitted(false);
                }, 3000);
            })
            .catch((error) => {
                console.error("Fetch error:", error);
                setSuccessMessage("There was an error submitting the form. Please try again.");
                setIsSubmitted(false);
            });
    };


    const onNext = () => {
        if (step < 5) setStep(step + 1);
    };

    const onBack = () => {
        if (step > 1) setStep(step - 1);
    };

    const onSubmit = (data) => {
        setFormData((prevData) => ({
            ...prevData,
            ...data, // Merge the current step's data into formData
        }));

        if (step === 5) {
            handleCustomSubmit(); // Submit all the accumulated data when on the last step
        } else {
            onNext(); // Go to the next step
        }
    };

    const clearForm = () => {
        methods.reset();
        setShowModal(false);
        setStep(1);
    }

    return (
        <main className="relative w-full">
            <Layout>
                <div className="relative w-full flex flex-col justify-center items-center bg-greywhite">
                    {/* Back Button */}
                    <button
                        onClick={() => window.history.back()}
                        className="absolute top-12 left-[12rem] flex items-center text-black hover:text-gray transition hover:delay-200 z-50
                            xl:left-[10rem]  lg:left-[2rem] md:left-5 md:top-6"
                    >
                        <IoIosArrowBack className="text-[20px] mr-2" />
                        <span className="text-sm font-medium">Back</span>
                    </button>

                    <FormProvider {...methods}>
                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                methods.handleSubmit(onSubmit)(e); // Explicitly submit through react-hook-form
                            }}
                            className="relative p-4 max-w-xl md:max-w-lg ms:max-w-full"
                        >
                            {step === 1 && <StepOne />}
                            {step === 2 && <StepTwo />}
                            {step === 3 && <StepThree />}
                            {step === 4 && <StepFour />}
                            {step === 5 && <StepFive />}

                            <div className="flex justify-between mt-4">
                                {step > 1 && (
                                    <button
                                        type="button"
                                        onClick={onBack}
                                        className="bg-black px-4 py-2 rounded-sm text-gray hover:bg-red hover:text-white 
                                        transition duration-300"
                                    >
                                        Back
                                    </button>
                                )}
                                <button
                                    type="submit"
                                    className="bg-red px-4 py-2 rounded-sm text-white hover:bg-black transition duration-300"
                                >
                                    {step === 5 ? "Submit" : "Next"}
                                </button>
                            </div>
                            {isSubmitted && (
                                <div className="flex items-center justify-center mt-8 bg-green-100 border border-green-300 rounded-md p-4 shadow-sm">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        fill="currentColor"
                                        viewBox="0 0 16 16"
                                        className="w-6 h-6 text-green-700 mr-2"
                                    >
                                        <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zM6.354 11.354l4.646-4.646a.5.5 0 0 0-.708-.708L6 10.293 4.354 8.646a.5.5 0 1 0-.708.708l2 2a.5.5 0 0 0 .708 0z" />
                                    </svg>
                                    <p className="text-green-700 text-sm md:text-base italic font-medium">
                                        {successMessage}
                                    </p>
                                </div>
                            )}
                        </form>
                    </FormProvider>

                    {/* Clear Form Button */}
                    <button
                        type="button"
                        onClick={() => setShowModal(true)}
                        className="mt-6 text-[16px] text-grey hover:text-black transition delay-300 underline underline-offset-4 decoration-grey"
                    >
                        Clear Form
                    </button>

                    {/* Modal for Clear Form Confirmation */}
                    {showModal && (
                        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                            <div className="bg-white rounded-lg p-6 w-[300px]">
                                <h2 className="text-lg font-semibold mb-4">Clear Form</h2>
                                <p className="mb-6">Are you sure you want to clear the form?</p>
                                <div className="flex justify-between">
                                    <button
                                        onClick={() => setShowModal(false)}
                                        className="text-white bg-black py-1 px-3 rounded-sm hover:bg-gray"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        onClick={clearForm}
                                        className="bg-red text-white py-1 px-3 rounded-sm hover:bg-red"
                                    >
                                        Clear Form
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Social Media Links */}
                    <div className="mt-[4rem] md:mt-[2rem]">
                        <SocialMedia />
                    </div>
                </div>
            </Layout>
        </main>
    );
};

export default Form;
