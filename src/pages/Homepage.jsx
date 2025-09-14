import React from "react";
import Navbar from "../components/Navbar";
import CameraIcon from "../assets/icons/Camera-feature.svg";
import MapIcon from "../assets/icons/Location.svg";
import TripLogz from "../assets/icons/Trip-logs.svg";
import Homefeature from "../components/HomeFeature";
import Arrow from "../assets/icons/arrow.svg";
const features = [
  {
    id: 1,
    image: CameraIcon,
    title: "Photo Stories",
    description: "Rich media galleries",
  },
  {
    id: 2,
    image: MapIcon,
    title: "Interactive Maps",
    description: "Track your routes",
  },
  {
    id: 3,
    image: TripLogz,
    title: "Detailed Trip Logs",
    description: "Capture every moment",
  },
];
const LandingPage = () => {
  return (
    <>
      <Navbar />
      <div className="h-full bg-[#F3F7F8] w-full text-center md:py-12  flex flex-col gap-2 px-5 py-16">
        <h1 className="md:text-7xl font-bold text-5xl">Your Journey,</h1>
        <h1 className="md:text-7xl font-bold text-[#51B9EF] text-5xl">
          Beautifully Documented
        </h1>
        <p className="md:text-[1.3rem] text-[#728195] max-w-3xl mx-auto mt-5 text-[1rem]">
          Document, organize, and share your trips with ease, creating a
          beautiful log of every place you've been and every memory you've made.
        </p>
        <div className="flex w-full justify-center gap-5 mt-15 flex-col md:flex-row items-center">
          {features.map((item) => {
            return (
              <Homefeature
                key={item.id}
                imgurl={item.image}
                title={item.title}
                description={item.description}
              />
            );
          })}
        </div>
        <button className="bg-[#5EC9ED] md:px-7 md:py-3 w-fit mx-auto text-white text-2xl mt-12 cursor-pointer rounded-[8px] py-2 px-4 flex gap-2 items-center">
          Get Started
          <img src={Arrow} alt="arrow" className="h-[1.5rem]" />
        </button>
      </div>
    </>
  );
};

export default LandingPage;
