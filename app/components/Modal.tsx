"use client";

import React from "react";
import { ModalProps } from "../types";

const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  children,
  chapterModal,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white bg-opacity-60">
      <div
        className={
          chapterModal
            ? `relative bg-[#324a8d] opacity-90 rounded-lg shadow-lg p-6 lg:w-[800px] lg:h-[300px] w-[95%]`
            : `relative bg-[#324a8d] opacity-90 rounded-lg shadow-lg p-6 lg:w-[700px] lg:h-[350px] w-[95%]`
        }
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-gray-500 hover:text-gray-700 w-[24px] h-[24px]"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              d="M19.0005 4.99988L5.00049 18.9999M5.00049 4.99988L19.0005 18.9999"
              stroke="white"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        {children}
      </div>
    </div>
  );
};

export default Modal;
