import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useContext, useRef } from "react";
import  { navcontext } from "../../context/Navcontext";
const Fullscreen = () => {
const fullscreenref = useRef(null)
    const [navopen,setnavopen] = useContext(navcontext)


    const stairsRef = useRef(null)
    useGSAP(()=>{
    const tl = gsap.timeline()
   
    tl.from('stair',{
      height:0,
      stagger:{
        amount:-0.12
      },

   
    })
    tl.pause()
    if(navopen){
      fullscreenref.current.style.display = "block"
      tl.play()
    }else{
      fullscreenref.current.style.display = "none"

      tl.reverse()
    }
 
  },[navopen])
  return (
    <div ref={fullscreenref} id="fullscreen" className="  w-screen h-screen text-white z-50  bg-black absolute">
     <div ref={stairsRef} className="h-screen  w-full fixed">
            

    <div  className="w-full h-full   flex  ">
      <div className="stair bg-black w-1/5 h-full "></div>
      <div className="stair bg-black w-1/5 h-full "></div>
      <div className="stair bg-black w-1/5 h-full "></div>
      <div className="stair bg-black w-1/5 h-full "></div>
      <div className="stair bg-black w-1/5 h-full "></div>
    </div>

     </div>

      <div className="relative">
        <div className="flex w-full justify-between items-start">
        <div className="w-36 p-3">
          <svg xmlns="http://www.w3.org/2000/svg" width="full" viewBox="0 0 103 44">
            <path
              fill="white"
              fillRule="evenodd"
              d="M35.1441047,8.4486911 L58.6905011,8.4486911 L58.6905011,-1.3094819e-14 L35.1441047,-1.3094819e-14 L35.1441047,8.4486911 Z M20.0019577,0.000230366492 L8.83414254,25.3433089 L18.4876971,25.3433089 L29.5733875,0.000230366492 L20.0019577,0.000230366492 Z M72.5255345,0.000691099476 L72.5255345,8.44846073 L94.3991559,8.44846073 L94.3991559,16.8932356 L72.5275991,16.8932356 L72.5275991,19.5237906 L72.5255345,19.5237906 L72.5255345,43.9274346 L102.80937,43.9274346 L102.80937,35.4798953 L80.9357483,35.4798953 L80.9357483,25.3437696 L94.3996147,25.3428482 L94.3996147,16.8953089 L102.80937,16.8953089 L102.80937,0.000691099476 L72.5255345,0.000691099476 Z M-1.30398043e-14,43.9278953 L8.78642762,43.9278953 L8.78642762,0.0057591623 L-1.30398043e-14,0.0057591623 L-1.30398043e-14,43.9278953 Z M58.6849955,8.4486911 L43.1186904,43.9274346 L52.3166592,43.9274346 L67.9877996,8.4486911 L58.6849955,8.4486911 Z M18.4688864,25.3437696 L26.7045278,43.9278953 L36.2761871,43.9278953 L28.1676325,25.3375497 L18.4688864,25.3437696 Z"
            ></path>
          </svg>
        </div>
        <div onClick={()=>{
          setnavopen(false)
        }} className="h-32 w-32 relative overflow-hidden cursor-pointer">
          <div className="h-42 w-1 top-2 bg-white absolute -rotate-45 origin-top hover:bg-[#D3FD50]"></div>
          <div className="h-42 top-2 w-1 bg-white right-0 absolute rotate-45 origin-top hover:bg-[#D3FD50]"></div>
        </div>
      </div>

      {/* Main Rows */}
      <div className="cursor-pointer py-7">
       <a href="/project"> <SectionRow title="project">
          
          <MarqueeAgence />
        </SectionRow></a>
       <a href="/agence"> <SectionRow title="Agence">
          
          <MarqueeAgence />
        </SectionRow></a>

        <SectionRow title="Contacts">
          <MarqueeContacts />
        </SectionRow>

        <SectionRow title="Blog">
          <MarqueeBlog />
        </SectionRow>
      </div>
      </div>
    </div>
  );
};

/* ✅ Reusable Row Component */
const SectionRow = ({ title, children }) => (
  <div className="moving-main relative border-y-1 py-0 group overflow-hidden">
    <h1 className="font-[font2] text-[8vw] leading-[0.8] py-2.5 uppercase text-center 
                   transition-opacity duration-500 group-hover:opacity-0">
      {title}
    </h1>
    <div className="move-link absolute inset-0 flex top-0 opacity-0 
                    transition-opacity duration-500 group-hover:opacity-100 overflow-hidden">
      {children}
      {children}
      {children}
    </div>
  </div>
);

/* 🔹 Marquee Content for Projects */
const MarqueeProjects = () => (
  <div className="moveX flex items-center bg-[#D3FD50] text-black shrink-0">
    <h2 className="whitespace-nowrap font-[font2] text-[8vw] uppercase">Pour tout voir</h2>
    <img className="h-28 rounded-full w-96 object-cover shrink-0"
         src="https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290-640x290.jpg" alt="" />
    <h2 className="whitespace-nowrap font-[font2] text-[8vw] uppercase">Pour tout voir</h2>
    <img className="h-32 rounded-full w-96 object-cover shrink-0"
         src="https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail-640x290.jpg" alt="" />
  </div>
);

/* 🔹 Marquee Content for Agence */
const MarqueeAgence = () => (
  <div className="moveX flex items-center bg-[#D3FD50] text-black shrink-0">
    <h2 className="whitespace-nowrap font-[font2] text-[8vw] uppercase">Agence Creative</h2>
    <img className="h-28 rounded-full w-96 object-cover shrink-0"
         src="https://k72.ca/uploads/teamMembers/MEL_640X290-640x290.jpg" alt="" />
    <h2 className="whitespace-nowrap font-[font2] text-[8vw] uppercase">Agence Digital</h2>
    <img className="h-32 rounded-full w-96 object-cover shrink-0"
         src="https://k72.ca/uploads/teamMembers/blank_copie_2-640x290.jpg" alt="" />
  </div>
);

/* 🔹 Marquee Content for Contacts */
const MarqueeContacts = () => (
  <div className="moveX flex items-center bg-[#D3FD50] text-black shrink-0">
    <h2 className="whitespace-nowrap font-[font2] text-[8vw] uppercase">Pour envoyer un fax ♥</h2>
    <h2 className="whitespace-nowrap font-[font2] text-[8vw] uppercase">Pour envoyer un fax ♥</h2>
  </div>
);

/* 🔹 Marquee Content for Blog (with gif) */
const MarqueeBlog = () => (
  <div className="moveX flex items-center bg-[#D3FD50] text-black shrink-0">
    <h2 className="whitespace-nowrap font-[font2] text-[8vw] uppercase">Lire lise article</h2>
    <img className="h-28 rounded-full w-96 object-cover shrink-0"
         src="https://k72.ca/uploads/blog/blogImg/50ff59cc0550df5b36543807a58db98c52e01a22274a317eafbfa5266941579b-640x290.png" alt="" />
    <h2 className="whitespace-nowrap font-[font2] text-[8vw] uppercase">Lire plus</h2>
    <img className="h-32 rounded-full w-96 object-cover shrink-0 "
         src="https://k72.ca/uploads/blog/blogImg/ier.com-16107673482102220.gif" alt="Blog gif" />
  </div>
);

export default Fullscreen;
