import React from "react";
import Banner from "./Banner/Banner";
import Featured from "./Featured/Featured";
import About from "./About/About";
import Testimonials from "./Testimonials/Testimonials";
import CommunityPosts from "./CommunityPosts/CommunityPosts";
import Newsletter from "./Newsletter/Newsletter";
import Team from "./Team/Team";
import FeaturedClasses from "./FeaturedClasses/FeaturedClasses";

const Home = () => {
  return (
    <div>
      <Banner />
      <Featured />
      <About />
      {/*  */}
      <FeaturedClasses />
      {/*  */}
      <Testimonials />
      <CommunityPosts />
      <Newsletter />
      <Team />
    </div>
  );
};

export default Home;
