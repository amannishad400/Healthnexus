import React from "react";


import "../styles/home.css";
import Navbar from "../Component/site/Navbar";
import Hero from "../Component/home/Hero";
import QuickLinks from "../Component/home/Quicklinks";
import Specialities from "../Component/home/Specialities";
import Facilities from "../Component/home/Facilities";
import Testimonial from "../Component/home/Testimonial";
import FAQ from "../Component/home/FAQ";
import BlogPreview from "../Component/home/BlogPreview";
import Footer from "../Component/site/Footer";


const Home = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <QuickLinks />
      <Specialities />
      <Facilities />
      <Testimonial />
      <FAQ />
      <BlogPreview />
      <Footer />
    </>
  );
};

export default Home;




  