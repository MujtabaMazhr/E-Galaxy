"use client"
import { useState,useRef,useEffect } from "react"
import Link from "next/link";
import "./page.css"

export default function Main() {
  let [username,setUsername] = useState(""),[phone_number,setPhoneNumber] = useState(""),[password,setPassword] = useState("");
  if (typeof window !=="undefined"){setUsername(localStorage.getItem("username"));}
  if (typeof window !=="undefined"){setPhoneNumber(localStorage.getItem("phone_number"));}
  if (typeof window !=="undefined"){setPassword(localStorage.getItem("password"));}
  let [profile_picture,setProfilePicture] = useState(""),[show_login_ui,setShowLoginUI] = useState(false);
  if (typeof window!=="undefined"){setProfilePicture(localStorage.getItem("profile_picture"))}
  let [select_picture,setSelectPicture] = useState(false),input_refs = [useRef(null),useRef(null),useRef(null)];
  let [show_error1,setShowError1] = useState(false),[show_error2,setShowError2] = useState(false),[show_error3,setShowError3] = useState(false);
  if (username==null){setUsername("");}
  if (profile_picture==null){setProfilePicture("");}
  useEffect(()=>{document.title = "E-Galaxy"},[])
  function showUsername(){
    let button = "";
    if (username==""||profile_picture==""){button = <div style={{fontWeight:"100",className:"login_button",textDecoration:"underline",textDecorationColor:"rgba(157, 168, 170, 1)",color:"rgba(157, 168, 170, 1)",cursor:"pointer",width:"50px"}} onClick={()=>{setShowLoginUI(true)}}>Login</div>}
    else{button = <div style={{display:"flex",gap:"15px",marginLeft:"-20px",flexWrap:"wrap",width:"30px"}}>
      <img src={`/${profile_picture}`} style={{width:"30px",height:"30px",borderRadius:"35px",marginLeft:"12px"}}></img>
      <div style={{marginTop:"3px",color:"rgba(119, 202, 232, 1)"}}>{username}</div>
    </div>}
    return button;
  }
  function processLogin(){
    return (
      <>
      <div style={{backgroundColor:"rgb(5,5,5)",opacity:".45",width:"350px",height:"350px",display:"flex",justifyContent:"center",borderRadius:"9px"}}>
        {
          select_picture==false&&
          <>
            <div style={{position:"relative",top:"10%",left:"80px"}}>Login</div>
            <div style={{display:"flex",flexDirection:"column",position:"relative",top:"23%",gap:"25px"}}>
              <input ref={input_refs[0]} className="input" placeholder="Enter Your Full Name" style={{backgroundColor:"grey",border:"none",borderRadius:"15px",width:"84%",height:"7%"}} onKeyDown={(e)=>{if (e.key=="Enter"){input_refs[1].current.focus();}}} onChange={(e)=>{
                if (String(e.target.value).length>=2){setShowError1(false);}
                else{setShowError1(true);}
              }}></input>
              <input ref={input_refs[1]} className="input" placeholder="Enter Your Phone Number " style={{backgroundColor:"grey",border:"none",borderRadius:"15px",width:"84%",height:"7%"}} onKeyDown={(e)=>{if (e.key=="Enter"){input_refs[2].current.focus();}}} onChange={(e)=>{
                if (String(e.target.value).length==11){console.log(e.target.value);setShowError2(false);}
                else{setShowError2(true);}
              }}></input>
              <input ref={input_refs[2]} className="input" placeholder="Set a Password" style={{backgroundColor:"grey",border:"none",borderRadius:"15px",width:"84%",height:"7%"}} onChange={(e)=>{
                if (String(e.target.value).length>=4){console.log(e.target.value);setShowError3(false);}
                else{setShowError3(true);}
              }}></input>
              <div style={{display:"flex",justifyContent:"center",width:"40%",height:"7%",backgroundColor:"white",borderRadius:"18px",color:"black",position:"relative",alignItems:"center",top:"25px",left:"31px",cursor:"pointer"}} onClick={(e)=>{if ((show_error1==false&&show_error2==false&&show_error3==false)){setSelectPicture(true);setUsername(input_refs[0].current.value);setPhoneNumber(input_refs[1].current.value);setPassword(input_refs[2].current.value);localStorage.setItem("username",input_refs[0].current.value);localStorage.setItem("phone_number",input_refs[1].current.value);localStorage.setItem("password",input_refs[2].current.value);}}}>Sign in</div>
            </div>
            <img src="/close_icon.png" style={{position:"relative",top:"3%",left:"-74%",width:"2vh",height:"2vh"}} onClick={()=>{setShowLoginUI(false)}}></img>
          </>
        }
          {
          select_picture==true&&
          <>
            <div style={{display:"flex",flexWrap:"wrap",width:"75%",height:"84%",gap:"15px"}}>
              <img src="avatar1.png" id="avatar1.png"  style={{width:"50px",height:"55px",borderRadius:"29px",opacity:"1"}} onClick={(event)=>{setProfilePicture(event.target.id);setShowLoginUI(false);localStorage.setItem("profile_picture",event.target.id)}}></img>
              <img src="avatar2.png" id="avatar2.png"  style={{width:"50px",height:"55px",borderRadius:"29px",opacity:"1"}} onClick={(event)=>{setProfilePicture(event.target.id);setShowLoginUI(false);localStorage.setItem("profile_picture",event.target.id)}}></img>
              <img src="avatar3.png" id="avatar3.png"  style={{width:"50px",height:"55px",borderRadius:"29px",opacity:"1"}} onClick={(event)=>{setProfilePicture(event.target.id);setShowLoginUI(false);localStorage.setItem("profile_picture",event.target.id)}}></img>
              <img src="avatar4.png" id="avatar4.png"  style={{width:"50px",height:"55px",borderRadius:"29px",opacity:"1"}} onClick={(event)=>{setProfilePicture(event.target.id);setShowLoginUI(false);localStorage.setItem("profile_picture",event.target.id)}}></img>
              <img src="avatar5.png" id="avatar5.png"  style={{width:"50px",height:"55px",borderRadius:"29px",opacity:"1"}} onClick={(event)=>{setProfilePicture(event.target.id);setShowLoginUI(false);localStorage.setItem("profile_picture",event.target.id)}}></img>
              <img src="avatar6.png" id="avatar6.png"  style={{width:"50px",height:"55px",borderRadius:"29px",opacity:"1"}} onClick={(event)=>{setProfilePicture(event.target.id);setShowLoginUI(false);localStorage.setItem("profile_picture",event.target.id)}}></img>
              <img src="avatar7.png" id="avatar7.png"  style={{width:"50px",height:"55px",borderRadius:"29px",opacity:"1"}} onClick={(event)=>{setProfilePicture(event.target.id);setShowLoginUI(false);localStorage.setItem("profile_picture",event.target.id)}}></img>
              <img src="avatar8.png" id="avatar8.png"  style={{width:"50px",height:"55px",borderRadius:"29px",opacity:"1"}} onClick={(event)=>{setProfilePicture(event.target.id);setShowLoginUI(false);localStorage.setItem("profile_picture",event.target.id)}}></img>
              <img src="avatar9.png" id="avatar9.png"  style={{width:"50px",height:"55px",borderRadius:"29px",opacity:"1"}} onClick={(event)=>{setProfilePicture(event.target.id);setShowLoginUI(false);localStorage.setItem("profile_picture",event.target.id)}}></img>
              <img src="avatar10.png" id="avatar10.png" style={{width:"50px",height:"55px",borderRadius:"29px",opacity:"1"}} onClick={(event)=>{setProfilePicture(event.target.id);setShowLoginUI(false);localStorage.setItem("profile_picture",event.target.id)}}></img>
              <div style={{marginTop:"30px"}}>Choose a Profile Picture</div>
            </div>
          </>
          }
      </div>
      {show_error1==true&&<div style={{color:"rgba(163, 21, 21, 1)",opacity:"1",fontWeight:"450"}}>A Username must contain Atleast 2 Characters.</div>}
      {show_error2==true&&<div style={{color:"rgba(163, 21, 21, 1)",opacity:"1",fontWeight:"450"}}>Phone Number is of 11 Numbers.</div>}
      {show_error3==true&&<div style={{color:"rgba(163, 21, 21, 1)",opacity:"1",fontWeight:"450"}}>Password should contain atleast 4 Characters.</div>}
      </>
    )
  }
  return (
    <>
      <div className="Container" style={{width:"100vw",height:"100vh"}} onClick={(e)=>{console.log("Username: ",username);}}>
        <div className="Logo" style={{display:"flex",marginLeft:"2vw",marginTop:"9vh",gap:"-10px",cursor:"default"}}>
          <img src="/galaxia_logo.png" width={"62px"} height={"62px"} style={{marginTop:"7px",borderRadius:"50px",opacity:".5",animation:"logo_animation 1250ms ease-in 0s infinite alternate forwards"}}></img>
          <h1 style={{fontWeight:"1",marginLeft:"15px",marginTop:"15px"}}>E-Galaxy</h1>
        </div>
        <div style={{position:"relative",left:"83vw",top:"-45px"}}>{showUsername()}</div>
        <video src="/bg_video3.mp4" className="video" autoPlay muted playsInline loop></video>
        {show_login_ui!=true&&<p style={{opacity:".65",position:"relative",top:"-80vh",marginLeft:"3vw",fontSize:"xx-large",animation:"slogan_animation 600ms ease-in-out 0s infinite alternate forwards"}}>Vibe like Shopping in a Galaxy.</p>}
        <div style={{display:"flex",justifyContent:"center",gap:"55px",position:"relative",top:"-42vh"}}>
          <Link href={"/cart"}><div style={{backgroundColor:"rgb(2,2,54)",width:"90px",height:"50px",borderRadius:"11px",display:"flex",justifyContent:"center",alignItems:"center",cursor:"pointer"}} className="interact_button">View Cart</div></Link>
          <Link href={"/orders_list"}><div style={{backgroundColor:"rgb(2,2,54)",width:"90px",height:"50px",borderRadius:"11px",display:"flex",justifyContent:"center",alignItems:"center",cursor:"pointer"}} className="interact_button">My Orders</div></Link>
        </div>
        <div style={{display:"flex",justifyContent:"center"}}>
          {show_login_ui==false&&<div style={{position:"relative",top:"-38vh",fontSize:"x-large"}}>Get Shirt that Make You Shine</div>}
        </div>
        <div style={{display:'flex',justifyContent:'center'}}><img src="/shirts_presentation.png" className="shirts_presentaion"></img></div>
        <div style={{display:'flex',justifyContent:'center'}}><Link href={{pathname:"/home/roomid127895410"}}><div style={{display:"flex",marginLeft:"1vw",justifyContent:"center",alignItems:"center",cursor:"pointer",backgroundColor:"rgb(2,2,54)",width:"90vw",height:"35px",borderRadius:"21px",marginTop:"-230px"}} className="shirts_button">Explore Shirts</div></Link></div>
        <img src="/shirts_presentation.png" style={{opacity:"0"}}></img>
        <div style={{display:"flex",justifyContent:"center"}}>
          <div style={{position:"relative",top:"-630px",fontSize:"x-large"}}>Get the AI Suggested Products</div>
        </div>
        <video src="/bg_video5.mp4" className="video5" autoPlay loop playsInline muted></video>
        <div style={{position:"relative",top:"-750px"}}>
          <div style={{display:"flex"}}>
            <img src="/delivery_icon.png" style={{width:"17vw",height:"17vw",opacity:"1",position:"relative"}}></img>
            <div style={{width:"21vw",marginLeft:"20px",marginTop:"1px"}}>Get the Ultra Fast Delivery within 2-4 hours.</div>
            <img src="/ai_icon.png" style={{width:"17vw",height:"17vw",marginLeft:"14vw",filter:"invert(1)",opacity:"1"}}></img>
            <div style={{width:"21vw",marginLeft:"14px",marginTop:"1px"}}>Get AI Suggestions a Smart Way to Find Clothes.</div>
          </div>
          <div style={{display:"flex",marginTop:"90px"}}>
            <img src="/designing_icon.png" style={{width:"17vw",height:"17vw"}}></img>
            <div style={{width:"28vw",marginLeft:"20px",marginTop:"1px"}}>Design Your Own Custom Cloth Designing with no Extra Charges.</div>
            <img src="/shirt_icon.png" style={{width:"17vw",height:"17vw",marginLeft:"7vw"}}></img>
            <div style={{width:"21vw",marginLeft:"15ppx",marginTop:"1px"}}>Find Rare Clothes that Make You Shine and Suits with Your Personality</div>
          </div>
        </div>
        <div style={{display:"flex",justifyContent:"center"}}>
          <div style={{position:"relative",top:"190px",position:"fixed"}}>
            {show_login_ui==true&&processLogin()}
          </div>
        </div>
        <div style={{display:"flex",justifyContent:"center",position:"relative",top:"-600px"}}>No hidden costs, no waiting — just high-quality fashion made for you.</div>
        <div style={{listStyle:"circle",position:"relative",top:"-450px",fontSize:"2vw"}}>
          <div style={{position:"relative"}}>
            <div>Problems we Fix that no one is Fixing Right Now: </div>
            <div style={{marginLeft:"8px"}}>
              <li>Ultra Fast Delivery in 2 to 4 Hours</li>
              <li>No Extra Fees on Cash on Delivery</li>
              <li>No Extra Charges on Your Custom Designs</li>
              <li>Easy Searching through AI</li>
              <li>High Quality Clothes that Matches with Your Personality</li>
              <li>Reliability and Customer Support</li>
              <li>Pay only when You will Get Your Order</li>
            </div>
          </div>
        </div>
        <div className="footer" style={{backgroundColor:"rgb(5,5,5)",width:"100vw",height:"28vh",position:"relative",top:"-400px",display:"flex",justifyContent:"center"}}>
          <div>
          <div style={{display:'flex',position:"relative",top:"50px"}}>
            <Link href={{pathname:"/"}}><div style={{marginLeft:"10px"}}>About Us</div></Link>
            <div style={{marginLeft:"100px",}}>Follow Us</div>
          </div>
          <div style={{display:'flex',position:"relative",top:"-35px",left:"275px",gap:"15px",width:"100px"}}>
            <Link href={{pathname:"https://www.x.com/GalaxyE584"}}><img src="https://images.seeklogo.com/logo-png/49/2/twitter-x-logo-png_seeklogo-492397.png" style={{filter:"invert(1)",width:"30px",height:"30px",marginTop:"57px"}}></img></Link>
            <Link href={{pathname:"https://www.facebook.com/61580630284071/"}}><img src="/facebook_icon.png" style={{filter:"invert(1)",width:"42px",height:"42px",marginTop:"50px"}}></img></Link>
            <Link href={{pathname:"https://www.instagram.com/egal.axy/"}}><img src="/instagram_icon.png" style={{filter:"invert(1)",width:"42px",height:"42px",marginTop:"50px"}}></img></Link>
          </div>
          <div style={{marginLeft:"14px"}}>Copyright © 2025 E-Galaxy All rights reserved.</div>
          </div>
        </div>
      </div>
    </>
  );
}