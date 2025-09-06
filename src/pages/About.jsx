import React from "react";

const About = () => {
  return (
    <section className="w-full min-h-screen flex justify-center items-center">
      <div className="content flex flex-col gap-02 mt-[120px] mb-[80px]">
        <div className="row flex justify-between items-center w-full">
          <img
            src="https://images.unsplash.com/photo-1624763149686-1893acf73092?q=80&w=1973&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt=""
            className="w-[49%] h-[500px] rounded-lg object-center object-cover"
          />
          <div className="row-text w-[49%]">
            <h2>Welcome to EventBliss!</h2>
            <p>
              At EventBliss, we believe that every occasion is a celebration of
              life's precious moments. Our mission is to turn your vision into
              an unforgettable experience, exceeding your expectations with our
              expertise, creativity, and attention to detail.
            </p>
          </div>
        </div>

        <div className="row flex justify-between items-center w-full">
          <div className="row-text w-[49%]">
            <h2>Our Story</h2>
            <p>
              EventBliss was founded by Shahzaib Khan with a passion for
              creating memorable events that bring people together. With years
              of experience in the industry, we have built a team of dedicated
              professionals who share our commitment to excellence. Our journey
              began with a simple idea: to make every event a blissful
              experience for our clients and their guests.
            </p>
          </div>

          <img
            src="https://plus.unsplash.com/premium_photo-1673626577922-1b3f9771fc3f?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt=""
            className="w-[49%] h-[500px] rounded-lg object-center object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default About;
