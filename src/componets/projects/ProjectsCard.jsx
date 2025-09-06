const ProjectsCard = (props) => {
  return (
    <>
     <div className='cursor-pointer transition-all group relative hover:rounded-4xl overflow-hidden w-1/2 h-full '>
          <img className='w-full h-full object-cover' src={props.image1} alt="" />
          <div className='opacity-0 transition-all group-hover:opacity-100 absolute flex items-center justify-center top-0 left-0 w-full h-full bg-black/10 '>
            <h2 className=' text-white text-6xl font-[font2] border-white p-2 uppercase border-2  rounded-full'>voir le porjet</h2>
          </div>
          </div>
   <div className='cursor-pointer transition-all group relative hover:rounded-4xl overflow-hidden w-1/2 h-full '>
          <img className='w-full h-full object-cover' src={props.image2} alt="" />
          <div className='opacity-0 transition-all group-hover:opacity-100 absolute flex items-center justify-center top-0 left-0 w-full h-full bg-black/10 '>
            <h2 className=' text-white text-6xl font-[font2] border-white p-2 uppercase border-2  rounded-full'>voir le porjet</h2>
          </div>
          </div>
    </>
  )
       
        
};

export default ProjectsCard;
