"use client";

import React, { useEffect, useRef } from "react";
import arrowAnimation from "../assets/arrow.json";
import Lottie, { LottieRefCurrentProps } from "lottie-react";

const ArrowAnimation: React.FC = () => {
  const lottieRef = useRef<LottieRefCurrentProps>(null);
  useEffect(() => {
    if (lottieRef.current) {
      lottieRef.current.playSegments([1, 210], true);
    }
  }, []);
  return (
    <div className="arrow-animation-container">
      <Lottie
        lottieRef={lottieRef}
        animationData={arrowAnimation}
        autoplay={false}
        loop={false}
        style={{ height: "100%", width: "100%" }}
      />
    </div>
  );
};

export default ArrowAnimation;
