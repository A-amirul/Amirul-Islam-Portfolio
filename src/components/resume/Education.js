import React from 'react'
import { motion } from 'framer-motion';
import ResumeCard from './ResumeCard';

const Education = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 0.5 } }}
      className="w-full grid grid-cols-1 md:grid-cols-2 gap-10 lgl:gap-20"
    >
      {/* part one */}
      <div>
        <div className="py-6 lgl:py-12 font-titleFont flex flex-col gap-4">
          {/* <p className="text-sm text-designColor tracking-[4px]">1998 - 2010</p> */}
          <h2 className="text-3xl md:text-4xl font-bold">Education Quality</h2>
        </div>
        <div className="mt-6 lgl:mt-14 w-full h-[1000px] border-l-[6px] border-l-black border-opacity-30 flex flex-col gap-10">
          <ResumeCard
            title="BSc in Computer Science"
            subTitle="Daffodil International University (2018 - 2022)"
            result="3.79/4"
            des="I have Completed my graduation from Daffodil International University in Computer Science and Engineering(CSE)."
          />
          <ResumeCard
            title="Web Development Courses"
            subTitle="Programming Hero (6 Months)"
            des="I have completed my Complete Web Development(MERN Stack) Course in Programming. I learned Html, css, Bootstrap, Tailwind css, Express JS, Node JS, MongoDB and Firebase."
          />
          <ResumeCard
            title="Secondary School Education"
            subTitle="Shimulia Secondary School (2009 - 2015)"
            result="5.00/5"
            des="I have completed my Secondary education from Shimulia High School."
          />
        </div>
      </div>


      {/* part Two */}

      <div>
        <div className="py-6 lgl:py-12 font-titleFont flex flex-col gap-4">
          {/* <p className="text-sm text-designColor tracking-[4px]">2010 - 2022</p> */}
          <h2 className="text-3xl md:text-4xl font-bold">Job Experience</h2>
        </div>
        <div className="mt-6 lgl:mt-14 w-full h-[1000px] border-l-[6px] border-l-black border-opacity-30 flex flex-col gap-10">
          <ResumeCard
            title="Frontend Developer"
            subTitle="Classic IT & Sky Mart Limited - (01/08/2023 - Present)"
            result="Dhaka, Bangladesh"
            des="Now I am working as a Frontend Developer at Classic IT & Sky Mart Limited."
          />
          <ResumeCard
            title="MERN Stack Developer"
            subTitle="Achieve IT Limited - (01/09/2022 - 01/07/2023)"
            result="Dhaka, Bangladesh"
            des="I started as a MERN Stack Developer at Achieve IT Limited."
          />
        </div>
      </div>
    </motion.div>
  );
}

export default Education