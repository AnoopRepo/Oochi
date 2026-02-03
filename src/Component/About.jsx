import React from 'react'
import { FaLongArrowAltUp } from "react-icons/fa";


const About = () => {
  return (
    <div className='w-full text-black rounded-tl-3xl rounded-tr-3xl bg-[#CDEA68] p-20 '>
        <h1 className='text-["Neue_Montreal"] text-[3vw] tracking-tight leading-[3.5vw]'>
        Ochi is a strategic presentation agency for forward-thinking businesses that need to raise funds, sell products, explain complex ideas, and hire great people.
        </h1>
        <div className='mt-20 w-full flex gap-5 pt-10 border-t-[1px] border-[#1c1f11]'>
            <div className='w-1/2'>
            <h1 className='capitalize text-5xl '>our approach :</h1>
            <button className='capitalize flex items-center gap-6 mt-10 text-white   bg-zinc-800 p-5 rounded-full'>read more 
                <div id='circle' className='w-4 h-4 rounded-full bg-white'>
            <span id='arrow' className='rotate-[45deg] z-10'><FaLongArrowAltUp/></span>
                     </div>
            </button>
            </div>
            <div className='bg-[#cfe083] w-1/2 h-[70vh] rounded-3xl'></div>

        </div>
   
    </div>
  )
}

export default About