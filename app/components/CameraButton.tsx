"use client";

import React from "react";
import { ButtonProps } from "../types";

const CameraButton: React.FC<ButtonProps> = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      className="fixed z-40 right-2  sm:right-5 lg:bottom-12 bottom-5 flex items-center justify-center w-auto text-white focus:outline-none"
      aria-label="Open Camera Modal"
    >
      {/* Blinking Border */}
      <div className="absolute inset-0 w-full h-full lg:border-[18px] border-[12px] border-[#9CD0E6] rounded-full animate-blink-one" />
      <div className="absolute lg:w-[105px] lg:h-[105px] lg:border-[4px] w-[68px] h-[68px] border-[2px] border-[#324a8d] rounded-full animate-blink-two" />
      <svg
        width="80" // Smaller size for mobile
        height="80"
        viewBox="0 0 122 122"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="sm:w-[122px] sm:h-[122px]" // Larger size for larger screens
      >
        <circle cx="61" cy="61" r="43" fill="#324A8D" />
        <path
          d="M46 80L54 72M58 72L66 80M56 72V82"
          stroke="white"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M41 60.75C41 56.6252 41 54.5628 43.0503 53.2814C45.1005 52 48.4003 52 55 52H57C63.5996 52 66.8994 52 68.9498 53.2814C71 54.5628 71 56.6252 71 60.75V63.25C71 67.3748 71 69.4372 68.9498 70.7186C66.8994 72 63.5996 72 57 72H55C48.4003 72 45.1005 72 43.0503 70.7186C41 69.4372 41 67.3748 41 63.25V60.75Z"
          stroke="white"
          strokeWidth="1.5"
        />
        <path
          d="M71 57.499L71.2518 57.348C75.4834 54.8087 77.5992 53.5391 79.2996 54.1521C81 54.7651 81 56.7975 81 60.8624V63.137C81 67.2018 81 69.2342 79.2996 69.8472C77.5992 70.4602 75.4834 69.1906 71.2518 66.6514L71 66.5002"
          stroke="white"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M62 52C64.7614 52 67 49.7614 67 47C67 44.2386 64.7614 42 62 42C59.2386 42 57 44.2386 57 47C57 49.7614 59.2386 52 62 52Z"
          stroke="white"
          strokeWidth="1.5"
        />
        <path
          d="M51 52C54.3137 52 57 49.3137 57 46C57 42.6863 54.3137 40 51 40C47.6863 40 45 42.6863 45 46C45 49.3137 47.6863 52 51 52Z"
          stroke="white"
          strokeWidth="1.5"
        />
      </svg>
    </button>
  );
};

export default CameraButton;
