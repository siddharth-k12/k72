import React from "react";
import ProjectsCard from "../componets/projects/ProjectsCard";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
const Project = () => {
  const project = [
    {
      image1:
        " https://images.unsplash.com/photo-1626992471289-cfc0954e33ae?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8YmFnJTIwc2t5fGVufDB8fDB8fHww  ",
      image2:
         "https://plus.unsplash.com/premium_photo-1663090619355-ca3b6e7d01c2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHNub3clMjAlMjBiaWtlfGVufDB8fDB8fHww",
    },
    {
      image1:
        "https://images.unsplash.com/photo-1733210438330-95dadd453e9f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHBhbmVjYWtlfGVufDB8fDB8fHww",
      image2:
        "https://images.unsplash.com/photo-1595950412676-5c96080e5234?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGNob2NsYXRlJTIwcGFja2V0fGVufDB8fDB8fHww",
    },
    {
      image1:
        "https://images.unsplash.com/photo-1592892111425-15e04305f961?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGNva2V8ZW58MHx8MHx8fDA%3D",
      image2:
        "https://images.unsplash.com/photo-1453396450673-3fe83d2db2c4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fG1hbnxlbnwwfHwwfHx8MA%3D%3D",
    },
    {
      image1:
        "https://images.unsplash.com/photo-1534616042650-80f5c9b61f09?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Z2xhc3N8ZW58MHx8MHx8fDA%3D",
      image2:
        "https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Y2F0fGVufDB8fDB8fHww",
    },
  ];
gsap.registerPlugin(ScrollTrigger)
  useGSAP(()=>{
    gsap.from('.hero',{
      height:0,
      stagger:{
        amount:0.5,
      },
      scrollTrigger:{
        trigger:".lol",
        // markers:true,
        start:"top 100%",
        end:"top -150%",
        scrub:true
      }
    })
  })
  return (
    <div className=" lg:p-3 p-2">
      <div className="max-lg:pt-52  max-md:pt-44 lg:pt-[13vw]">
        <h2 className="uppercase text-[font2] text-7xl  lg:text-[12vw]">
          Projets<sup>16</sup>
        </h2>
      </div>
      <div className="  -lg:mt-10 lol">
        {project.map(function (elem,idx) {

          return   <div key={idx} className=' hero max-md:w-[100vh] max-md:pl-5  w-full lg:h-[700px]  mb-4 min-md:flex max-md:flex-wrap lg:flex-row flex-col lg:gap-4 gap-2 '>
          
          <ProjectsCard image1={elem.image1} image2={elem.image2} />;
          </div>
        })}
      </div>
    </div>
  );
};

export default Project;
