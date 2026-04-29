import React, { useState, useEffect } from "react";
import { agon1 } from "../assets";
import { IoIosMail } from "react-icons/io";

const PopupForm = () => {
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [successMessage, setSuccessMessage] = useState("");
    const [showPopup, setShowPopup] = useState(false);
    const [isVisible, setIsVisible] = useState(false);
    const [formData, setFormData] = useState({ email: "" });
    const [errors, setErrors] = useState({ email: false, invalidEmail: false });

    useEffect(() => {
        const formSubmitted = localStorage.getItem("formSubmitted");
        const lastSubmissionTime = localStorage.getItem("lastSubmissionTime");
        const currentTime = new Date().getTime();

        // If the form was submitted, don't show the popup again
        if (formSubmitted) return;

        // Show the popup after 1 hour if it hasn't been shown or form hasn't been filled
        if (lastSubmissionTime && currentTime - lastSubmissionTime < 3600000) return;

        // Show popup after 3 seconds
        const popupTimer = setTimeout(() => {
            setShowPopup(true);
            setTimeout(() => setIsVisible(true), 12);
        }, 3000);

        return () => clearTimeout(popupTimer);
    }, []);

    const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    const handleClose = () => {
        setIsVisible(false);
        setTimeout(() => setShowPopup(false), 300);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
        setErrors({ email: false, invalidEmail: false });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.email) {
            setErrors({ email: true, invalidEmail: false });
            return;
        }

        if (!validateEmail(formData.email)) {
            setErrors({ email: false, invalidEmail: true });
            return;
        }

        setIsSubmitted(true);

        try {
            const response = await fetch(
                "https://script.google.com/macros/s/AKfycbzr-B5bqKw5CzRVESkNlg1hFbEP86sXGByqYMy_h0CNQOJ0V7dZ1ISC3xddKps6Vbob/exec",
                {
                    method: "POST",
                    body: new FormData(document.querySelector("form")),
                }
            );

            const data = await response.json();

            if (data.message) {
                setSuccessMessage(data.message);
            } else {
                setSuccessMessage("Subscription successful!");
            }

            setFormData({ email: "" });

            // Set form submission flag and timestamp in localStorage
            localStorage.setItem("formSubmitted", "true");
            localStorage.setItem("lastSubmissionTime", new Date().getTime());
        } catch (error) {
            console.error(error);
            setSuccessMessage("Something went wrong. Please try again.");
        } finally {
            setTimeout(() => setIsSubmitted(false), 3000);
        }
    };

    return (
        showPopup && (
            <div
                className={`w-full h-auto fixed inset-0 bg-black bg-opacity-40 z-50 
                        flex justify-center items-center transition-opacity duration-300 
                        ${isVisible ? "opacity-100" : "opacity-0"
                    }`}
            >
                <div
                    className={`relative w-[55%] h-[70%] bg-white shadow-lg flex items-center 
                        transform transition-transform duration-300 lg:w-[90%]
                        ${isVisible ? "scale-100" : "scale-95"}`}
                >
                    <button
                        className="absolute top-3 right-6 text-[40px] text-grey hover:text-black z-50"
                        onClick={handleClose}
                    >
                        &times;
                    </button>
                    <div className="absolute bottom-0 left-2 z-50 block md:hidden">
                        <img src={agon1} alt="Master Agon" width={250} height={250} />
                    </div>
                    <div className="relative w-[32%] h-full lg:w-[26%] block md:hidden">
                        <div className="w-[65%] h-full bg-red lg:w-[50%]"></div>
                    </div>
                    <div className="relative w-[68%] h-full flex flex-col items-center px-[4rem] py-12 lg:w-[70%]">
                        <h2 className="text-[18px] font-[500]">ENTER YOUR EMAIL TO GET TIPS ON</h2>
                        <h1 className="text-[35px] text-black font-body font-bold my-6 text-center leading-[1.2]">
                            Mindful Master Agon
                        </h1>
                        <form onSubmit={handleSubmit} className="w-full mt-6">
                            <div className="flex items-center border-[2px] border-gray rounded-sm">
                                <IoIosMail className="text-[26px] ml-3 text-grey" />
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Email"
                                    className="w-full py-4 px-4 bg-transparent focus:outline-none"
                                    value={formData.email}
                                    onChange={handleChange}
                                />
                            </div>
                            {errors.email && (
                                <div className="text-red text-sm mt-2 opacity-70">
                                    Email is required.
                                </div>
                            )}
                            {errors.invalidEmail && (
                                <div className="text-red text-sm mt-2 opacity-70">
                                    Invalid email address.
                                </div>
                            )}
                            <button
                                type="submit"
                                className="bg-red text-[22px] text-greywhite font-[600] py-3 px-4 rounded-sm w-full mt-6 hover:bg-grey transition duration-300"
                            >
                                SUBSCRIBE
                            </button>
                            {isSubmitted && (
                                <div className="flex items-center justify-center mt-4 bg-green-100 border border-green-300 rounded-md p-2 shadow-sm">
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
                        <p className="text-[16px] mt-6">
                            Get notified on dates and special offers!
                        </p>
                    </div>
                </div>
            </div>
        )
    );
};

export default PopupForm;
