"use client"
import { useState,useRef,useEffect } from "react"
import { useRouter } from "next/navigation";
import { DotLottieReact } from '@lottiefiles/dotlottie-react';

export default function Product_Buyers(){
    let [show_animation,showAnimation] = useState(true);
    setTimeout(()=>{showAnimation(false)},2000);
    return(
        <>
          <div style={{width:"100vw",height:"100vh"}}>
            {show_animation==true&&<DotLottieReact src="https://lottie.host/2440792c-32cc-4c8b-8db6-7019e993ff88/CX26Y5xevg.lottie" loop autoplay style={{width:"60vw",height:"60vw",position:"relative",left:"19vw",top:"-10vw"}}/>}
            {show_animation==false}
          </div>
        </>
    )
}