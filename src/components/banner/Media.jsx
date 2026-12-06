import React from 'react'
import { FaFacebookF, FaDownload, FaNodeJs, FaBootstrap, FaTwitter, FaLinkedinIn, FaReact } from "react-icons/fa";
import { SiTailwindcss, SiNextdotjs } from "react-icons/si";
const Media = () => {
  return (
    <>
      <a download='' href={'Md Amirul Islam-Resume.pdf'} className="text-white normal-case">
        <div className='inline-flex justify-center items-center rounded-full btn btn-outline border  p-3 hover:bg-slate-400 hover:text-black transition-colors'>
          <span className="mr-2">Download Resume</span>
          <FaDownload />
        </div>
      </a>
      <div className="flex flex-col xl:flex-row gap-6 lgl:gap-0 justify-between">

        <div>
          <h2 className="text-base uppercase font-titleFont mb-4">
            Find me in
          </h2>
          <div className="flex gap-4">
            <span className="bannerIcon" title="Facebook">
              <FaFacebookF />
            </span>
            <span className="bannerIcon" title="Twitter" >
              <FaTwitter />
            </span>
            <span className="bannerIcon" title="Linkedin">
              <FaLinkedinIn />
            </span>
          </div>
        </div>
        <div>
          <h2 className="text-base uppercase font-titleFont mb-4">
            BEST SKILL ON
          </h2>
          <div className="flex gap-4">
            <span className="bannerIcon" title="React JS">
              <FaReact />
            </span>
            <span className="bannerIcon" title="Next JS" >
              <SiNextdotjs />
            </span>
            <span className="bannerIcon" title="Node Js">
              <FaNodeJs />
            </span>
            <span className="bannerIcon" title="Tailwind CSS">
              <SiTailwindcss />
            </span>
            <span className="bannerIcon" title="BootStrap">
              <FaBootstrap />
            </span>

          </div>
        </div>
      </div>

    </>

  )
}

export default Media