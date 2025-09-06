import React, { useState } from "react";
import PrimaryBtn from "../components/primaryBtn";
import { useDispatch } from "react-redux";
import { createContact } from "../redux/actions/auth";

const Contact = () => {
  const [name, setName] = useState();
  const [email, setEmail] = useState();
  const [message, setMessage] = useState();

  const dispatch = useDispatch();
  const submitHandler = (e) => {
    e.preventDefault();
    dispatch(createContact(name, email, message));
  };
  return (
    <section className="w-full flex justify-center items-center">
      <div className="content flex flex-col items-center gap-3 mt-[120px]">
        <div className="heading text-center">
          <h2>Contact Us</h2>
          <p className="text-gray">
            Lorem ipsum, dolor sit amet consectetur <br /> adipisicing elit.
            Porro, illo?
          </p>
        </div>

        <form
          action=""
          className="w-[60%] p-[20px] rounded bg-light_bg flex flex-col gap-3"
          onSubmit={submitHandler}
        >
          <input
            type="text"
            placeholder="Enter Name"
            className="bg-white"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="email"
            placeholder="Enter Email"
            className="bg-white"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <textarea
            name=""
            id=""
            placeholder="Message"
            className="bg-white h-[100px] p-[12px] rounded-lg outline-none"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          ></textarea>
          <PrimaryBtn
            title={"Send"}
            customStyling={"bg-crimson rounded-lg text-white"}
          />
        </form>
      </div>
    </section>
  );
};

export default Contact;
