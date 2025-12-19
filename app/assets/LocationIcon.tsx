import React from "react";

const LocationIcon: React.FC = () => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="25"
      viewBox="0 0 24 25"
      fill="none"
    >
      <path
        d="M15.5 11.5C15.5 13.433 13.933 15 12 15C10.067 15 8.5 13.433 8.5 11.5C8.5 9.567 10.067 8 12 8C13.933 8 15.5 9.567 15.5 11.5Z"
        stroke="black"
        strokeWidth="1.5"
      />
      <path
        d="M21 11.5C21 18.5 12 22.5 12 22.5C12 22.5 3 18.5 3 11.5C3 6.52944 7.02944 2.5 12 2.5C16.9706 2.5 21 6.52944 21 11.5Z"
        stroke="black"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default LocationIcon;
