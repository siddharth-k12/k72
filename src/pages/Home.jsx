import React from 'react'
import Video from '../componets/home/Video'
import Homenav from '../componets/home/Homenav'
import Homebottom from '../componets/home/Homebottom'

const Home = () => {
  return (
    <div className='overflow-x-hidden' >
       <div className=' fixed '>
         <Video/>
       </div>
        
      <div className="  h-screen w-screen relative flex justify-between flex-col text-white">
        <Homenav />
        <Homebottom />
      </div>
    </div>
  )
}

export default Home