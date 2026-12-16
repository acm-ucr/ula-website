"use client";

import Card from "@/components/Card";
import Alumni from "@/data/AlumniData";
import { motion } from "motion/react";

const animateAlumni = {
  initial: { opacity: 0, y: 35 },
  whileInView: { opacity: 1, y: 0 },
  transition: {
    duration: 0.8,
  },
};

const AlumniMapping = () => {
  return (
    <div className="mx-4 flex flex-col place-items-center bg-ula-blue-highlight py-8 lg:mx-8 lg:flex-row lg:flex-wrap lg:items-center lg:justify-center">
      {Alumni.map((Alumnus, index) => (
        <motion.div
          key={index}
          {...animateAlumni}
          className="relative m-4 flex w-10/12 flex-col items-center justify-center lg:w-1/4"
        >
          <Card name={Alumnus.name} image={Alumnus.image} hasFlip={false} />
        </motion.div>
      ))}
    </div>
  );
};

export default AlumniMapping;
