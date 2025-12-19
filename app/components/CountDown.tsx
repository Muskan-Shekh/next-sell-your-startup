"use client";

import React, { useState, useEffect } from "react";
import { calculateTimeLeft } from "../utils/countdown";
const Countdown: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, []);
  return (
    <div className="flex items-center justify-center text-2xl bg-white rounded-3xl py-2 mt-10">
      <span>
        {timeLeft.days}D : {timeLeft.hours}H : {timeLeft.minutes}M :{" "}
        {timeLeft.seconds}S
      </span>
    </div>
  );
};

export default Countdown;
