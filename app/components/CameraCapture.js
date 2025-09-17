"use client";

import { useRef, useState, useEffect } from "react";
import "./CameraCapture.css";
import html2canvas from "html2canvas";

export default function CameraCapture({username,phone_number,address,landmark,order_number,price}){
  const videoRef = useRef(null),canvasRef = useRef(null),design_ref = useRef(null);
  const [photo, setPhoto] = useState(null);
  const [stream, setStream] = useState(null);
  // Start camera when component mounts
  useEffect(() => {
    const startCamera = async () => {
      try {
        const mediaStream = await navigator.mediaDevices.getUserMedia({
          video: true,
        });
        setStream(mediaStream);
        if (videoRef.current) {
          videoRef.current.srcObject = mediaStream;
        }
      } catch (err) {
        console.error("Error accessing camera:", err);
      }
    };

    startCamera();

    return () => {
      // Stop camera when component unmounts
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  // Take photo
  const takePhoto = () => {
    if (!videoRef.current || !canvasRef.current) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    if (ctx) {
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      ctx.drawImage(video, 20, 0, canvas.width, canvas.height);
      const imageData = canvas.toDataURL("image/png");
      setPhoto(imageData);window.scroll({top:370,behavior:"smooth"})
    }
  };
  async function getResponse(image){
    const fetching = await fetch("https://e-galaxy-server.up.railway.app/api/return_products",{
      method: "POST",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify({"data":`${image}`,"username":`${username}`,"phone_number":`${phone_number}`,"address":`${address}`,"landmark":`${landmark}`,"order_number":`${order_number}`,"price":`${price}`})
    });
    const response = await fetching.json();
    return response;
  }
  async function sendPicture(event){
    const canvas = await html2canvas(canvasRef.current, {useCORS:true,scale:2})
    const data_url = canvas.toDataURL("image/png");
    //console.log("Design URL: ",data_url);setDesign(data_url);
    let data = await getResponse(data_url);
    console.log("Sent Design: ",data);
    event.target.textContent = "Checking";
    setTimeout(()=>{window.location.reload();},4000);
  }
  return (
    <div className="flex flex-col items-center space-y-4">
      <video ref={videoRef} autoPlay playsInline className="rounded-lg w-80" onClick={takePhoto}/>
      <div style={{display:"flex",justifyContent:"center",marginTop:"-90px"}}>
        <button
          onClick={takePhoto}
          style={{backgroundColor:"white",borderRadius:"25px",color:"black",fontWeight:"1",fontFamily:`"Saira",sans-serif`,fontSize:"small",width:"85px",height:"35px"}}
        >
          Take Photo
        </button>
      </div>
      <canvas ref={canvasRef} className="hidden" />
      {photo && (
        <div style={{display:"flex",justifyContent:"center",marginTop:""}}>
          <div style={{display:"flex",justifyContent:"center",alignItems:"center",backgroundColor:"rgb(2,2,54)",width:"75px",height:"45px",borderRadius:"17px",marginTop:"18px",cursor:"pointer",fontWeight:"1",fontFamily:`"Saira",sans-serif`}} onClick={sendPicture}>Send</div>
        </div>
      )}
    </div>
  );
}