"use client";

import React, { useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { NewsLetterSchema } from "../types";
import { snippetImage, CheckMarkCircle } from "../assets";
import Modal from "./Modal";
import { collection, addDoc, onSnapshot } from "firebase/firestore";
import { toast } from "react-toastify";
import { db } from "../utils/firebase";
import Image from "next/image";

const Snippets: React.FC = () => {
  const [isChapterModalOpen, setChapterModalOpen] = useState(false);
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
    setLoading(true);
    try {
      const docRef = await addDoc(collection(db, "subscribers"), {
        email: email,
        createdAt: new Date(),
        emailStatus: "pending",
      });
      const unsubscribe = onSnapshot(docRef, (doc) => {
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
  const openChapterModal = () => setChapterModalOpen(true);
  const closeChapterModal = () => setChapterModalOpen(false);
  const handleNavigateAmazon = () => {
    window.open(
      "https://www.amazon.com/Sell-Your-Start-Up-Founders-Navigate-ebook/dp/B0D42HRP81/ref=sr_1_1?crid=39NX7QJYTXK4X&dib=eyJ2IjoiMSJ9.ELYXaUxyBzZ85DZSpnzi_A._1HQ6huNcAPNX5zttlFvuq4DotUh50Yyl1PjcZmvByI&dib_tag=se&keywords=sell+your+start-up+syeda+nawroj&qid=1727299851&sprefix=%2Caps%2C132&sr=8-1"
    );
  };
  return (
    <section className="container mx-auto ap-10 flex flex-col lg:flex-row justify-between items-center h-auto lg:px-0 px-4 mt-[28px]">
      <div className="w-full lg:w-2/4">
        <h2 className="text-black text-base sm:text-2xl lg:text-2xl font-bold leading-normal mb-4 lg:text-left">
          Understand the game of M&A so you can successfully sell your business!
        </h2>
        <p className="text-justify text-black text-base sm:text-lg lg:text-xl font-normal leading-relaxed sm:leading-[30px] mb-6">
          M&A is a complex, expensive, and time-consuming process. Start-up
          founders looking to sell their company – especially on their first
          such transaction – can find the process daunting and dissatisfying.
          However, M&A need not be a hurdle to your success. With the right
          guide, you can confidently lead M&As that achieve your business
          objectives.
        </p>
        <div className="flex flex-col sm:flex-row sm:space-x-4 gap-4 lg:justify-start lg:items-start mx-auto lg:w-full w-[70%]">
          <button
            className="px-6 py-3 bg-[#324a8d] rounded-full text-white text-sm sm:text-base font-normal hover:opacity-90 transition"
            onClick={handleNavigateAmazon}
          >
            Get Your Copy Now!
          </button>
          <button
            className="px-6 py-3 rounded-full border border-black text-black text-sm sm:text-base font-normal"
            onClick={openChapterModal}
          >
            Read Sample Chapter
          </button>
        </div>
      </div>
      <div className="w-full lg:w-auto mt-6 lg:mt-3 pt-0 lg:pt-10">
        <Image
          src={snippetImage}
          alt="Sell Your Start-Up"
          className="w-full h-auto lg:w-[496px] lg:h-[380px]"
        />
      </div>
      {isChapterModalOpen && (
        <Modal
          isOpen={isChapterModalOpen}
          onClose={closeChapterModal}
          chapterModal={isChapterModalOpen}
        >
          {emailSent ? (
            <div className="py-5 px-4 sm:px-10 flex flex-col items-center justify-center">
              <Image src={CheckMarkCircle} alt="circle" />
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

export default Snippets;
