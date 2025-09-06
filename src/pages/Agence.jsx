import  { useRef } from "react";
import {useGSAP} from '@gsap/react'
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
const Agence = () => {
 let imagediv =  useRef(null)
 let imageelem = useRef(null)
 const imageArry = [
  'https://k72.ca/uploads/teamMembers/Carl_480x640-480x640.jpg',
  'https://k72.ca/uploads/teamMembers/Olivier_480x640-480x640.jpg',
  'https://k72.ca/uploads/teamMembers/Lawrence_480x640-480x640.jpg',
  'https://k72.ca/uploads/teamMembers/HugoJoseph_480x640-480x640.jpg',
  'https://k72.ca/uploads/teamMembers/ChantalG_480x640-480x640.jpg',
  'https://k72.ca/uploads/teamMembers/MyleneS_480x640-480x640.jpg',
  'https://k72.ca/uploads/teamMembers/SophieA_480x640-480x640.jpg',
  'https://k72.ca/uploads/teamMembers/Claire_480x640-480x640.jpg',
  'https://k72.ca/uploads/teamMembers/Michele_480X640-480x640.jpg',
  'https://k72.ca/uploads/teamMembers/MEL_480X640-480x640.jpg ',
  'https://k72.ca/uploads/teamMembers/MEL_480X640-480x640.jpg',
  'https://k72.ca/uploads/teamMembers/MAXIME_480X640_2-480x640.jpg',
  'https://k72.ca/uploads/teamMembers/MEGGIE_480X640_2-480x640.jpg',
  'https://k72.ca/uploads/teamMembers/joel_480X640_3-480x640.jpg',


 ]

 gsap.registerPlugin(ScrollTrigger)
 useGSAP(()=>{
  gsap.from(imagediv.current,{
    scrollTrigger:{
     trigger:imagediv.current,
     start:'top 24%',
     end:'top -110%',
      scrub:true,
      pin:true,
      pinSpacing:true,
      pinReparent:true,
      pinType:"transform",
      anticipatePin:1,
      invalidateOnRefresh:true,
      onUpdate:(e)=>{
      let imageIndex;
        if(e.progress < 1){
         imageIndex   = Math.floor(e.progress * imageArry.length -1 )
        }else{
          imageIndex = imageArry.length-1
        }


       imageelem.current.src = imageArry[imageIndex]
     
        console.log(imageIndex);
        
        
        
        
      }
    }
  })
 })
  return (
    <div className="py-2">
      <div ref={imagediv} className= " absolute overflow-hidden lg:w-60 lg:h-75  lg:top-64 lg:left-120 ">
      <img ref={imageelem} className="rounded-2xl w-full object-cover h-full" src="https://k72.ca/uploads/teamMembers/Carl_480x640-480x640.jpg" alt="" />
      </div>
      <div>
        <div className="relative font-[font2]">
      <div className="lg:mt-[55vh] mt-[10vh]">
        <h1 className="uppercase text-center  text-[10vw] lg:text-[20vw] leading-[17vw]">
          Soixan7e <br />
          Douze
        </h1>
      </div>
      <div className="pl-[40%]">
        <p className="lg:text-5xl text-2xl max-md:w-2xl ">
          &nbsp; &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Notre curiosité nourrit notre créativité. On reste humbles et on dit
          non aux gros egos, même le vôtre. Une marque est vivante. Elle a des
          valeurs, une personnalité, une histoire. Si on oublie ça, on peut
          faire de bons chiffres à court terme, mais on la tue à long terme.
          C’est pour ça qu’on s’engage à donner de la perspective, pour bâtir
          des marques influentes.
        </p>
      </div>
    </div>
      </div>
      <div className="section2 h-screen ">

      </div>
    </div>
  );
};

export default Agence;
