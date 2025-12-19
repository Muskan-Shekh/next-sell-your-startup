"use client";

/* eslint-disable @typescript-eslint/no-explicit-any */
import { collection, addDoc, onSnapshot } from "firebase/firestore";
import React, { useState } from "react";
import { toast } from "react-toastify";
import { db, logCustomEvent } from "../utils/firebase";
import { SubmitHandler, useForm } from "react-hook-form";
import { NewsLetterSchema } from "../types";

const NewsLetter: React.FC = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm<NewsLetterSchema>();
  const [email, setEmail] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
  };

  const onSubmit: SubmitHandler<NewsLetterSchema> = async () => {
    setLoading(true);
    logCustomEvent("claimed_gift");
    try {
      const docRef = await addDoc(collection(db, "subscribers"), {
        email: email,
        createdAt: new Date(),
        emailStatus: "pending",
      });
      const unsubscribe = onSnapshot(docRef, (doc:any) => {
        const data = doc.data();
        if (data) {
          if (data.emailStatus === "sent") {
            toast.success("Gift has been sent to your email address 🎉");
            reset();
            setLoading(false);
            unsubscribe();
          } else if (data.emailStatus === "failed") {
            toast.error(`Oops! Something went wrong: ${data.errorMessage}`);
            setLoading(false);
            unsubscribe();
          } else if (data.emailStatus === "pending") {
            setLoading(false);
          }
        }
      });
    } catch (error: any) {
      setLoading(false);
      toast.error(`Error sending email ${error}`);
    }
  };

  return (
    <div id="gifts" className="relative container mx-auto h-[35vh] flex justify-center items-center mb-16 sm:mb-32 mt-8 sm:mt-10 py-6 sm:py-8 px-4">
      <div className="absolute inset-0 bg-[#324a8d] opacity-90 rounded-xl" />

      <div className="relative z-10 w-full max-w-[1047px] text-center flex flex-col justify-center items-center gap-4 sm:gap-6 px-4 sm:px-6">
        <h2 className="text-white text-2xl sm:text-4xl font-bold">
          Gifts for You
        </h2>

        <p className="text-white text-sm sm:text-base font-normal">
          Enhance your M&A journey with downloadable bonus materials designed to
          complement the insights and practical resources from the book.
        </p>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="relative w-full max-w-full sm:max-w-[633px] flex items-center bg-white rounded-full"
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
            className={`w-full py-4 sm:py-6 px-4 sm:px-6 text-gray-500 text-sm sm:text-base bg-transparent rounded-full outline-none border ${
              errors.email ? "border-red-500" : "border-gray-300"
            } focus:outline-none`}
            onChange={handleEmailChange}
          />
          <button
            type="submit"
            className="inline-flex items-center absolute right-2 sm:right-3 px-4 sm:px-6 py-2 sm:py-3 bg-[#324a8d] text-white text-sm sm:text-base rounded-full hover:opacity-90 transition"
          >
            Claim Gifts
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
          </button>
        </form>
        {errors.email && (
          <span className="text-red-500">{errors.email.message}</span>
        )}
      </div>
    </div>
  );
};

export default NewsLetter;
