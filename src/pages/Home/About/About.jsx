import React from "react";
import { motion as Motion } from "framer-motion";

const About = () => {
  return (
    <section className="bg-base-100 py-16 px-4">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-10">
        {/* Image/illustration */}
        <Motion.img
          src="https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=800&q=80"
          alt="About FitNexus"
          className="w-full lg:w-1/2 rounded-xl shadow-lg"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        />

        {/* Text Content */}
        <Motion.div
          className="lg:w-1/2 text-center lg:text-left"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            About <span className="text-accent">FitNexus</span>
          </h2>
          <p className="text-gray-600 mb-4">
            At <span className="font-semibold text-primary">FitNexus</span>, we
            are more than just a fitness platform — we’re your personal gateway
            to transformation. Our mission is to empower people of all levels to
            achieve their health and fitness goals through expert guidance,
            cutting-edge programs, and a supportive community.
          </p>
          <p className="text-gray-600">
            Whether you're starting your fitness journey or aiming to push your
            limits, our certified trainers, flexible class options, and
            innovative tracking tools are here to support your growth. Together,
            we build a stronger, healthier you.
          </p>
        </Motion.div>
      </div>
    </section>
  );
};

export default About;
