"use client";

import React from "react";
import { StarIcon } from "../assets";

const Stars: React.FC<{ rating: number }> = ({ rating }) => {
  const stars = Array.from({ length: 5 }, (_, i) => (
    <StarIcon key={i} index={i} rating={rating} />
  ));
  return <div className="flex space-x-1">{stars}</div>;
};

export default Stars;
