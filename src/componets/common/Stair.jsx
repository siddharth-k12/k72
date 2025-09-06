import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";
import { useLocation } from "react-router-dom";

const Stair = (props) => {
    
    let path = useLocation().pathname
    
     const stairsRef = useRef(null)
     const pageref = useRef(null)
  useGSAP(()=>{
    const tl = gsap.timeline()
      tl.to(stairsRef.current ,{
      display:'block',
    })
    tl.from(".stair",{
      height:0,
      stagger:{
        amount:-0.12
      },
      
    })
    tl.to(".stair",{
      y:'100%',
      stagger:{
        amount:-0.15

      }
    })
    tl.to(stairsRef.current ,{
      display:'none'
    })  
    tl.to('.stair',{
      y:'0%'  
    })
    gsap.from(pageref.current,{
        opacity:0,
        delay:1.4,
        backgroundColor:"black",
        scale:1.2
    })
  },[path])
  return (
  <div>
    
  <div ref={stairsRef} className="w-full h-screen fixed  z-20 top-0">
    <div  className="w-full h-full  flex  ">
      <div className="stair bg-black w-1/5 h-full "></div>
      <div className="stair bg-black w-1/5 h-full "></div>
      <div className="stair bg-black w-1/5 h-full "></div>
      <div className="stair bg-black w-1/5 h-full "></div>
      <div className="stair bg-black w-1/5 h-full "></div>
    </div>
  </div>
  <div ref={pageref}>
    {props.children}
  </div>
  </div>
  )
}

export default Stair