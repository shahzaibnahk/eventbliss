import React from "react";
import { Link } from "react-router-dom";

const Event = ({ image, title, description }) => {
  return (
    <div className="w-full bg-light_crimson flex flex-col gap-2 p-4 rounded-lg justify-center">
      <img src={image} alt="" className="rounded-lg" />
      <p className="title font-flv text-xl lg:text-2xl text-black">{title}</p>
      <p className="desc text-dark_gray text-base">{description}</p>
    </div>
  );
};

export default Event;
