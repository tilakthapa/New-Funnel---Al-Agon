import React, { useState } from 'react';
import { bgbook, eBook } from "../assets";
import { FaUser, FaEnvelope, FaPaperPlane, FaExclamationCircle } from 'react-icons/fa';

const Ebook = () => {
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');
    const [formData, setFormData] = useState({ name: '', email: '' });
    const [errors, setErrors] = useState({ name: false, email: false, invalidEmail: false });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });

        // Clear errors when user starts typing
        setErrors({ ...errors, [name]: false, invalidEmail: false });
    };

    const validateEmail = (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Validation
        let isValid = true;
        let newErrors = { name: false, email: false, invalidEmail: false };

        if (!formData.name) {
            newErrors.name = true;
            isValid = false;
        }
        if (!formData.email) {
            newErrors.email = true;
            isValid = false;
        }
        if (formData.email && !validateEmail(formData.email)) {
            newErrors.invalidEmail = true;
            isValid = false;
        }

        setErrors(newErrors);

        if (!isValid) return;

        setIsSubmitted(true);

        // Form data to be submitted
        const data = new URLSearchParams();
        data.append('name', formData.name);
        data.append('email', formData.email);

        fetch("https://script.google.com/macros/s/AKfycbyP6o8czvz8YbP1hIgOXzl2uIHS3-5gXnKwByp28_GHckg7GNluzkOCljkWz4ubq4-G0A/exec", {
            method: "POST",
            body: data
        })
            .then((res) => res.json()) // Parse the JSON response
            .then((data) => {
                console.log(data.message); // Access the 'message' property from the response
                setSuccessMessage(data.message); // Show success message

                // Clear input fields and reset form state
                setFormData({ name: '', email: '' });
                setErrors({ name: false, email: false, invalidEmail: false });

                setTimeout(() => {
                    setIsSubmitted(false);
                }, 3000);

            })
            .catch((error) => {
                console.error(error);
                setSuccessMessage("Something went wrong. Please try again.");
            });
    };

    return (
        <div className="relative mx-[130px] pl-[80px] py-[50px] rounded-xl shadow-lg my-[80px] flex flex-row 
            items-center justify-between bg-no-repeat bg-cover xl:mx-[60px] md:mx-[20px] lg:flex-col-reverse 
            lg:items-start lg:px-[40px] sm:px-[20px] md:my-[60px] sm:my-[40px] sm:py-[35px]"
            style={{ backgroundImage: `url(${bgbook})` }}>
            <div className="w-[50%] xl:w-[55%] lg:w-full">
                <h1 className="text-[35px] text-black font-body font-[700] md:text-[30px] sm:text-[26px]">The ultímate
                    <span className='text-red'> Reset </span>
                    Plan</h1>
                <p className="text-[20px] sm:text-[18px]">
                    Effortless strategies to drop weight, build strength, and feel rejuvenated.
                    Get my <span className='bg-red text-greywhite px-2'>FREE ebook</span> with
                    non-negotiable steps to <span className='underline underline-offset-4 decoration-pink'>reset
                        your life, lose weight, boost energy,</span> and
                    <span className='underline underline-offset-4 decoration-pink'> thrive</span> at any age!
                </p>
                <form onSubmit={handleSubmit} className="w-[80%] space-y-4 mt-10 md:w-full sm:mt-7 sm:space-y-2">
                    <div>
                        <div className="flex items-center border border-[#bebebeb7] rounded-sm bg-white">
                            <FaUser className="text-[18px] text-stone-500 ml-3 sm:text-[16px]" />
                            <input
                                type="text"
                                name="name"
                                placeholder="Your Name"
                                aria-label="Name"
                                className="flex-1 py-3 px-4 bg-transparent focus:outline-none sm:text-[14px] sm:px-2"
                                value={formData.name}
                                onChange={handleChange}
                            />
                        </div>
                        {errors.name && (
                            <div className="flex items-center text-red text-sm opacity-70 mt-1">
                                <FaExclamationCircle className="mr-2" />
                                <span>Name is required</span>
                            </div>
                        )}
                    </div>
                    <div>
                        <div className="flex items-center border border-[#bebebeb7] rounded-sm bg-white">
                            <FaEnvelope className="text-[18px] text-stone-500 ml-3 sm:text-[16px]" />
                            <input
                                type="email"
                                name="email"
                                placeholder="Your Email"
                                aria-label="Email"
                                className="flex-1 py-3 px-4 bg-transparent focus:outline-none sm:text-[14px] sm:px-2"
                                value={formData.email}
                                onChange={handleChange}
                            />
                        </div>
                        {errors.email && (
                            <div className="flex items-center text-red text-sm opacity-70 mt-1">
                                <FaExclamationCircle className="mr-2" />
                                <span>Email is required</span>
                            </div>
                        )}
                        {errors.invalidEmail && (
                            <div className="flex items-center text-red text-sm opacity-70 mt-1">
                                <FaExclamationCircle className="mr-2" />
                                <span>Invalid email address</span>
                            </div>
                        )}
                    </div>
                    <button
                        type="submit"
                        className="flex items-center justify-center bg-red text-[20px] font-[500] 
                        text-greywhite rounded-[5px] px-4 py-2 md:text-[18px] sm:text-[16px] sm:px-3 sm:rounded-[3px]
                        hover:bg-black transition-all duration-300"
                    >
                        <FaPaperPlane className="mr-2" />
                        SUBMIT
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
                            <p className="text-green-700 text-sm md:text-base italic font-medium sm:text-[12px]">
                                {successMessage}
                            </p>
                        </div>
                    )}
                </form>
            </div>
            <div className="w-[40%] flex justify-end lg:w-full">
                <img src={eBook} alt="ebook" loading="lazy" />
            </div>
        </div>
    );
};

export default Ebook;
