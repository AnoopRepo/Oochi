// this page is for animation only

// import React from 'react'

// const Animation = () => {
//    const [rotate, setRotate] = useState(0)
//       useEffect(() => {
//         window.addEventListener("mousemove",(e)=>{
//           let mouseX = e.clientX;
//           let mouseY = e.clientY;
  
//           let deltaX = mouseX - window.innerWidth/2;
//           let deltaY = mouseY - window.innerHeight/2;
  
//           var angle = Math.atan2(deltaY,deltaX) * (180/Math.PI);
//           setRotate(angle -180); 
//         })
//       })
      
//     return (
//       <div className='eyes w-full  bg-red-500 h-screen overflow-hidden '>
//         <div className='relative w-full h-screen bg-center bg-cover  bg-[url(https://ochi.design/wp-content/uploads/2022/05/Top-Viewbbcbv-1-1440x921.jpg)]'>   
//          <div className=' absolute  top-1/2 left-1/2 flex gap-5 -translate-x-[50%] -translate-y-[50%] '>
//              <div className='bg-zinc-100 w-[10vw] h-[10vw] flex items-center justify-center rounded-full'>
//              <div className='w-2/3 h-2/3 bg-black   rounded-full relative'>
//               <div style={{transform:`translate(-50%,-50%) rotate(${rotate}deg)`}} className='line h-8 absolute  top-1/2 left-1/2  -translate-x-[50%] -translate-y-[50%] w-full'>
//                 <div  className='w-8 h-8  bg-white rounded-full'></div>
                  
//                   </div> 
              
//               </div>
  
//              </div>
//              <div className='bg-zinc-100 w-[10vw] h-[10vw] flex items-center justify-center rounded-full'>
//               <div className='w-2/3 h-2/3 bg-black   rounded-full relative'>
//               <div style={{transform:`translate(-50%,-50%) rotate(${rotate}deg)`}} className='line h-8 absolute  top-1/2 left-1/2  -translate-x-[50%] -translate-y-[50%] w-full'>
//                 <div  className='w-8 h-8  bg-white rounded-full'></div>
                  
//                   </div> 
              
//               </div>
//              </div>
//           </div> 
//         </div>
//         <div className='w-full  py-20 rounded-tl-3xl rounded-tr-3xl bg-[#004D43]'>
//       <div className='border-t-2 p-2 border-b-2 font-bold border-zinc-300 flex gap-10 overflow-hidden whitespace-nowrap'>
//         <motion.h1 initial={{x:0}} animate={{x:"-100%"}} transition={{duration:8 , ease:"linear" , repeat:Infinity }}  className=' text-[15vw] leading-none font-["FOunders_Grotesk_X-condensed"] uppercase'>we are ochi</motion.h1>
//         <motion.h1 initial={{x:0}} animate={{x:"-100%"}} transition={{duration:8 , ease:"linear" , repeat:Infinity }}  className=' text-[15vw] leading-none font-["FOunders_Grotesk_X-condensed"] uppercase'>we are ochi</motion.h1>
//         <motion.h1 initial={{x:0}} animate={{x:"-100%"}} transition={{duration:8 , ease:"linear" , repeat:Infinity }}  className=' text-[15vw] leading-none font-["FOunders_Grotesk_X-condensed"] uppercase'>we are ochi</motion.h1>
//       </div>
//     </div>
//       </div>
//       )
// }

// export default Animation
