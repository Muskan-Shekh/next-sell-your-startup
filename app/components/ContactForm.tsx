"use client";

/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import {
  CalendarIcon,
  LinkedinSolidIcon,
  LinkIcon,
  LocationIcon,
  MailIcon,
  MailIcon2,
  textIcon,
} from "../assets";
import { FormValues } from "../types";
import axios from "axios";
import { toast } from "react-toastify";
import { logCustomEvent } from "../utils/firebase";
import Image from "next/image";

const ContactForm: React.FC = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    trigger,
    reset,
  } = useForm<FormValues>();
  const [phone, setPhone] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    try {
      setLoading(true);
      logCustomEvent("contact_form_submitted");
      const clioPayload = {
        inbox_lead: {
          from_first: data.firstName,
          from_last: data.lastName,
          from_message: data.message,
          from_email: data.email,
          from_phone: data.phone,
          referring_url: "https://sellyourstartup.com/",
          from_source: "https://sellyourstartup.com/",
        },
        inbox_lead_token: process.env.VITE_CLIO_INBOX_LEAD_TOKEN,
      };
      const response = await axios.post(
        "https://us-central1-sell-your-startup-22b04.cloudfunctions.net/createClioContact",
        { clioPayload }
      );

      if (response.status === 201) {
        toast.success("Contact details submitted successfully!");
        reset();
        setPhone("");
        setValue("phone", "");
        setLoading(false);
      } else {
        toast.error(`Failed with status: ${response.status}`);
        setLoading(false);
      }
    } catch (error: any) {
      setLoading(false);
      toast.error("Failed to submit the form. Please try again.", error);
    }
  };

  const handleNavigateTOS = () => {
    window.open("/terms-and-conditions", "_blank");
  };
  return (
    <div className="gap-8 py-10 w-full container mx-auto h-auto">
      <h2 className="text-black text-2xl sm:text-4xl mb-10 font-bold sm:text-left">
        Get in Touch With Us
      </h2>

      <div className="w-full bg-[#b0d9eb] rounded-xl p-8 shadow-lg">
        <div className="flex flex-col lg:flex-row justify-between gap-8">
          <div className="flex flex-col gap-8 w-full lg:w-[40%]">
            <h3 className="text-black text-4xl font-bold">CONTACT</h3>
            <div className="flex flex-col gap-6 cursor-pointer">
              <div className="flex items-center gap-4">
                <LocationIcon />
                <span className="text-black text-base font-normal">
                  San Francisco Bay Area, California
                </span>
              </div>
              <div className="flex items-center gap-4">
                <LinkedinSolidIcon />
                <a
                  className="text-black text-base font-normal cursor-pointer"
                  href="https://www.linkedin.com/company/empowering-legal-solutions/"
                  target="_blank"
                >
                  Empowering Legal Solutions
                </a>
              </div>
              <div className="flex items-center gap-4">
                <MailIcon />
                <span className="text-black text-base font-normal cursor-pointer">
                  contact@empowering.legal
                </span>
              </div>
              <div className="flex items-center gap-4">
                <LinkIcon />
                <a
                  className="text-black text-base font-normal"
                  href="https://empowering.legal/"
                  target="_blank"
                >
                  Empowering.legal
                </a>
              </div>
              <div className="flex items-center gap-4">
                <CalendarIcon />
                <a
                  className="text-black text-base font-normal underline"
                  target="_blank"
                  href="https://app.lawmatics.com/forms/share/1deea1d5-aaf5-4485-bf02-edb7958361ee" //updated
                  // href="https://www.differencepress.com/book-launch-syeda-nazifa-nawroj?rq=Nazifa&fbclid=IwZXh0bgNhZW0CMTEAAR2pgXIAzW0i5tlXi3wb04k90Gs9ZnSG8jx6QURNruIfTU6fJKM6ufapJ6c_aem_Y5SN7xrDdTIS-wLCtnd1RQ" // old
                >
                  Register for a Virtual Book Event
                </a>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-6 w-full lg:w-[60%]"
          >
            {/* First Name and Last Name */}
            <div className="flex flex-col md:flex-row justify-between gap-6">
              <div className="flex flex-col w-full md:w-2/4 relative h-[55px]">
                <Image
                  className="absolute left-3 top-[45%] transform -translate-y-1/2 text-gray-500"
                  src={textIcon}
                  alt="icon"
                />
                <input
                  type="text"
                  placeholder="First Name"
                  {...register("firstName", {
                    required: "First Name is required",
                  })}
                  className={`w-full pl-12 pr-4 py-3 bg-white rounded-lg border ${
                    errors.firstName ? "border-red-500" : "border-gray-300"
                  } focus:outline-none`}
                />
                {errors.firstName && (
                  <span className="text-red-500">
                    {errors.firstName.message}
                  </span>
                )}
              </div>
              <div className="flex flex-col w-full md:w-2/4 relative h-[55px]">
                <Image
                  className="absolute left-3 top-[45%] transform -translate-y-1/2 text-gray-500"
                  src={textIcon}
                  alt="icon"
                />
                <input
                  type="text"
                  placeholder="Last Name"
                  {...register("lastName", {
                    required: "Last Name is required",
                  })}
                  className={`w-full pl-12 pr-4 py-3 bg-white rounded-lg border ${
                    errors.lastName ? "border-red-500" : "border-gray-300"
                  } focus:outline-none`}
                />
                {errors.lastName && (
                  <span className="text-red-500">
                    {errors.lastName.message}
                  </span>
                )}
              </div>
            </div>
            <div className="flex flex-col md:flex-row justify-between gap-6">
              <div className="flex flex-col w-full md:w-2/4 relative h-[55px]">
                <Image
                  className="absolute left-3 top-[46%] transform -translate-y-1/2 text-gray-500"
                  src={MailIcon2}
                  alt="icon"
                />
                <input
                  type="email"
                  placeholder="john.doe@mail.com"
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/,
                      message: "Enter a valid email",
                    },
                  })}
                  className={`w-full pl-12 pr-4 py-3 bg-white rounded-lg border ${
                    errors.email ? "border-red-500" : "border-gray-300"
                  } focus:outline-none`}
                />
                {errors.email && (
                  <span className="text-red-500">{errors.email.message}</span>
                )}
              </div>
              {/* Phone Number with Country Picker */}
              <div className="flex flex-col w-full md:w-2/4">
                <PhoneInput
                  country={"us"}
                  {...register("phone", {
                    required: "Contact number is required",
                  })}
                  value={phone}
                  onChange={(value: string) => {
                    setPhone(value);
                    setValue("phone", value);
                    trigger("phone");
                  }}
                  containerClass="w-full px-4 py-2 bg-white rounded-lg"
                />
                {errors.phone && (
                  <span className="text-red-500">{errors.phone.message}</span>
                )}
              </div>
            </div>
            {/* Message */}
            <textarea
              rows={6}
              placeholder="Write your message here!"
              {...register("message", { required: "Message is required" })}
              className={`w-full px-4 py-3 bg-white rounded-lg border ${
                errors.message ? "border-red-500" : "border-gray-300"
              } focus:outline-none`}
            />
            {errors.message && (
              <span className="text-red-500">{errors.message.message}</span>
            )}

            {/* Terms and Conditions */}
            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
              <div className="flex flex-col w-full md:w-2/4">
                <div className="flex flex-row items-center">
                  <input
                    type="checkbox"
                    id="agree"
                    {...register("terms", {
                      required: "You must agree to the terms",
                    })}
                    className="w-4 h-4"
                  />
                  <label
                    htmlFor="agree"
                    className="text-black text-base font-normal ml-4 mt-[1px]"
                  >
                    I agree with all the{" "}
                    <span
                      className="underline cursor-pointer"
                      onClick={handleNavigateTOS}
                    >
                      terms and conditions
                    </span>
                  </label>
                </div>
                {errors.terms && (
                  <span className="text-red-500">{errors.terms.message}</span>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex items-center px-6 py-3 bg-[#324a8d] text-white text-sm sm:text-base rounded-full hover:opacity-90 transition"
              >
                Send
                {loading && (
                  <svg
                    aria-hidden="true"
                    role="status"
                    className="inline ml-2 w-4 h-4 text-white animate-spin"
                    viewBox="0 0 100 101"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
                      fill="#E5E7EB"
                    ></path>
                    <path
                      d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z"
                      fill="currentColor"
                    ></path>
                  </svg>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;
