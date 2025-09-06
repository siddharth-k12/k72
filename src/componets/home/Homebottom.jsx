import {  Link } from "react-router-dom"

const Homebottom = () => {
  
     
  return (
    <div className="flex justify-center items-center gap-3  font-[font2]">

<div className="">
        <Link className="text-[5vw] border px-[2vw] select-none border-white  flex items-center  rounded-full leading-[8vw] hover:text-[#D3FD50] hover:border-[#D3FD50]" to={'/project'}>PROJECTS</Link>

</div>
<div className="">
        <Link className="text-[5vw] border px-[2vw] select-none border-white  flex items-center  rounded-full leading-[8vw] hover:text-[#D3FD50] hover:border-[#D3FD50]" to={'/agence'}>AGENCE</Link>


</div>
        
    </div>
  )
}

export default Homebottom