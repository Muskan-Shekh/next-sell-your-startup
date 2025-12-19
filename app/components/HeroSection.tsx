"use client";

import React, { useEffect, useState } from "react";
import gsap from "gsap";
import CameraButton from "./CameraButton";
import Modal from "./Modal";
import Countdown from "./CountDown";
import { collection, addDoc, onSnapshot } from "firebase/firestore";
import { toast } from "react-toastify";
import { db, logCustomEvent } from "../utils/firebase";
import { SubmitHandler, useForm } from "react-hook-form";
import { NewsLetterSchema } from "../types";
import { CheckMarkCircle } from "../assets";
import Image from "next/image";

const HeroSection: React.FC = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<NewsLetterSchema>();
  const [email, setEmail] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [emailSent, setEmailSent] = useState<boolean>(false);
  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
  };
  const onSubmit: SubmitHandler<NewsLetterSchema> = async () => {
    logCustomEvent("clicked_send_sample_chapter");
    setLoading(true);
    try {
      const docRef = await addDoc(collection(db, "subscribers"), {
        email: email,
        createdAt: new Date(),
        emailStatus: "pending",
      });
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const unsubscribe = onSnapshot(docRef, (doc:any) => {
        const data = doc.data();
        if (data) {
          if (data.emailStatus === "sent") {
            reset();
            setLoading(false);
            setEmailSent(true);
            unsubscribe();
          } else if (data.emailStatus === "failed") {
            toast.error(`Oops! Something went wrong: ${data.errorMessage}`);
            setLoading(false);
            unsubscribe();
          }
        }
      });
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      setLoading(false);
      toast.error(`Error sending email ${error}`);
    }
  };
  useEffect(() => {
    // GSAP animation to bring content from bottom to top
    gsap.fromTo(
      ".hero-content",
      { y: 100, opacity: 0 }, // Start from 100px down and fully transparent
      {
        y: 0, // End at the original position
        opacity: 1, // Fully visible
        duration: 1.5, // Animation duration
        stagger: 0.3, // Delay between animations for each element
        ease: "power3.out", // Easing function
      }
    );
  }, []);
  const [isModalOpen, setModalOpen] = useState(false);
  const openModal = () => {
    setModalOpen(true);
    setChapterModalOpen(false);
  };
  const closeModal = () => setModalOpen(false);
  const [isChapterModalOpen, setChapterModalOpen] = useState(false);
  const openChapterModal = () => setChapterModalOpen(true);
  const closeChapterModal = () => setChapterModalOpen(false);

  const handleNavigateAmazon = () => {
    window.open(
      "https://www.amazon.com/Sell-Your-Start-Up-Founders-Navigate-ebook/dp/B0D42HRP81/ref=sr_1_1?crid=39NX7QJYTXK4X&dib=eyJ2IjoiMSJ9.ELYXaUxyBzZ85DZSpnzi_A._1HQ6huNcAPNX5zttlFvuq4DotUh50Yyl1PjcZmvByI&dib_tag=se&keywords=sell+your+start-up+syeda+nawroj&qid=1727299851&sprefix=%2Caps%2C132&sr=8-1"
    );
    logCustomEvent("redirected to amazon");
  };
  const handleRegistration = () => {
    window.open(
      "https://app.lawmatics.com/forms/share/1deea1d5-aaf5-4485-bf02-edb7958361ee" //updated
      // "https://www.differencepress.com/book-launch-syeda-nazifa-nawroj?rq=Nazifa&fbclid=IwZXh0bgNhZW0CMTEAAR2pgXIAzW0i5tlXi3wb04k90Gs9ZnSG8jx6QURNruIfTU6fJKM6ufapJ6c_aem_Y5SN7xrDdTIS-wLCtnd1RQ" //old
    );
  };
  return (
    <section className="flex flex-col items-center gap-10 w-full mx-auto pt-16 lg:pt-[15%] pb-[8%] h-auto">
      <h1 className="hero-content text-4xl sm:text-5xl mt-20 md:text-6xl lg:text-8xl font-bold text-[#de4fb2] mb-4 text-center lg:mt-10">
        SELL YOUR <span className="text-black">START-UP</span>
      </h1>
      <p className="hero-content text-[16px] sm:text-xl md:text-2xl lg:text-3xl font-semibold text-center mb-[12px] lg:mb-6">
        The Founder&apos;s Guide to Navigate and Win at M&A
      </p>
      <p className="hero-content text-base sm:text-lg md:text-xl lg:text-2xl text-center text-black-600 mb-[12px] lg:mb-8">
        By Syeda Nazifa Nawroj, Esq
      </p>
      <div className="hero-content flex flex-col sm:flex-row gap-4">
        <button
          className="bg-[#324a8d] text-white px-6 py-3 rounded-3xl hover:opacity-90 transition"
          onClick={handleNavigateAmazon}
        >
          Get Your Copy Now
        </button>
        <button
          className="border border-black text-black-600 px-6 py-3 rounded-3xl transition"
          onClick={openChapterModal}
        >
          Read Sample Chapter
        </button>
      </div>
      <CameraButton onClick={openModal} />

      {isModalOpen && (
        <Modal
          isOpen={isModalOpen}
          onClose={closeModal}
          chapterModal={isChapterModalOpen}
        >
          <div className="p-5">
            <h2 className="text-2xl font-normal text-white lg:text-left text-center">
              Attend Seminar
            </h2>
            <p className="text-base font-light text-white mt-4 lg:text-left text-center">
              Mark your calendars 28th September 2024
            </p>
            <Countdown />
            <div className="flex flex-col sm:flex-row justify-between items-center mt-10 px-5">
              <h1 className="flex items-center text-white font-light text-sm mb-4 sm:mb-0">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="36"
                  height="36"
                  viewBox="0 0 36 36"
                  fill="none"
                  className="mr-4"
                >
                  <path
                    d="M31.7515 10.5C33.4161 14.3163 33.4161 18.6837 31.7515 22.5M4.24839 22.5C2.58387 18.6837 2.58387 14.3163 4.24839 10.5"
                    stroke="white"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M22.5 16.5C22.5 18.9854 20.4854 21 18 21C15.5146 21 13.5 18.9854 13.5 16.5C13.5 14.0147 15.5146 12 18 12C20.4854 12 22.5 14.0147 22.5 16.5Z"
                    stroke="white"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M18 5.25C24.0882 5.25 29.25 10.392 29.25 16.6303C29.25 22.968 24.0042 27.4155 19.1588 30.4398C18.8057 30.643 18.4064 30.75 18 30.75C17.5936 30.75 17.1943 30.643 16.8412 30.4398C12.0049 27.3859 6.75 22.9899 6.75 16.6303C6.75 10.392 11.9118 5.25 18 5.25Z"
                    stroke="white"
                    strokeWidth="1.5"
                  />
                </svg>
                Secramento, California
              </h1>
              <button
                className="border border-white text-white px-6 py-3 rounded-3xl transition"
                onClick={handleRegistration}
              >
                Get Yourself Registered
              </button>
            </div>
          </div>
        </Modal>
      )}

      {isChapterModalOpen && (
        <Modal
          isOpen={isChapterModalOpen}
          onClose={closeChapterModal}
          chapterModal={isChapterModalOpen}
        >
          {emailSent ? (
            <div className="py-5 px-4 sm:px-10 flex flex-col items-center justify-center">
              <Image src={CheckMarkCircle} alt="circle"/>
              <h1 className="text-xl sm:text-3xl md:text-xl font-medium text-white text-center mt-4">
                An email has been sent to your provided email address with
                sample chapter
              </h1>
            </div>
          ) : (
            <div className="py-5 px-4 sm:px-10">
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-medium text-white text-center">
                Get Sample Chapter
              </h1>
              <p className="text-sm sm:text-base text-center font-thin text-white mt-4">
                An email will be sent to your provided email address containing
                Sample Chapter
              </p>
              <form
                className="relative w-full flex items-center bg-white rounded-full mt-8 sm:mt-16"
                onSubmit={handleSubmit(onSubmit)}
              >
                <input
                  type="email"
                  placeholder="John.doe@mail.com"
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/,
                      message: "Enter a valid email",
                    },
                  })}
                  onChange={handleEmailChange}
                  className="w-full py-3 sm:py-6 px-4 sm:px-6 text-gray-500 text-base bg-transparent rounded-full outline-none"
                />
                <button className="inline-flex items-center absolute right-2 sm:right-3 px-4 sm:px-6 py-2 sm:py-3 bg-[#324a8d] text-white text-base rounded-full hover:opacity-90 transition">
                  <span className="block sm:hidden">Send</span>{" "}
                  {/* Show "Send" text on mobile */}
                  <span className="hidden sm:block">Send Sample Chapter</span>
                  {loading && (
                    <svg
                      aria-hidden="true"
                      role="status"
                      className="inline ml-3 w-5 h-5 text-white animate-spin"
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
                  {/* Show "Send Sample Chapter" on larger screens */}
                </button>
              </form>
              {errors.email && (
                <span className="text-red-500 flex justify-center mt-2">
                  {errors.email.message}
                </span>
              )}
            </div>
          )}
        </Modal>
      )}
    </section>
  );
};

export default HeroSection;
