"use client"
import { useState,useRef,useEffect } from "react"
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import Link from "next/link";
import "./page.css"

export default function Room6(){
    let [showBot,setshowBot] = useState(false),[product_name,setProductName] = useState([]),[product_price,setProductPrice] = useState([]),[product_size,setProductSize] = useState([]),[order_number,setOrderNumber] = useState("");
    //useEffect(()=>{if (typeof window !== "undefined"){setOrderNumber(localStorage.getItem("order_number"));}},[])
    let [show_product_info,showProductInfo] = useState(false),[product_id,setProductId] = useState(""),[reverse_animation,setReverseAnimation] = useState("product_info_animation 1.5s ease-out 0s 1 alternate forwards"),[shirt_reverse_animation,setShirtReverseAnimation] = useState("");
    let product_names = [],cart_products = [[],[],[]],[username,setUserName] = useState(""),[phone_number,setPhoneNumber] = useState(""),[discount_offer,setDiscountOffer] = useState(0),[show_discount_code,showDiscountCode] = useState(true),[code_accurated,setCodeAccurated] = useState(false);
    useEffect(()=>{if (typeof window !== "undefined"){setPhoneNumber(localStorage.getItem("phone_number"));setUserName(localStorage.getItem("username"))}},[])
    let [show_offer_board,showOfferBoard] = useState(false),[get_offer,setGetOffer] = useState(false),[offer,setOffer] = useState(""),[deal_completed,setDealCompleted] = useState(false),[show_final_deal,setShowFinalDeal] = useState(false),[show_enter_button,showEnterButton] = useState(false);
    let [bot_opacity,setBotOpacity] = useState(1),tokens_array = [],[tokens,setTokens] = useState([]),discount_ref = useRef();
    let [show_filtered_orders,setFilteredOrders] = useState(false),prompt_ref = useRef(null),[show_warning,showWarning] = useState(false),[top_position,setTopPosition] = useState("0px"),[discount_code,setDiscountCode] = useState(""),[show_discounted_products,showDiscountedProducts] = useState(false);
    useEffect(()=>{setDealCompleted(false)},[]);
    useEffect(()=>{
      if (discount_ref.current){discount_ref.current.value = "";}
      setDiscountCode("");
    },[]);
    useEffect(()=>{document.title = "E-Galaxy - Shirts"},[])
    /*if ((username!=null&&phone_number!=null)&&(username!=""&&phone_number!="")){
      setOrderNumber()
    }*/
    async function getData(){
      //let data = await getResponse();
      let data = {
        "message":[{"data1":[["The Red Toy"]],"data2":[["1499"]],"data3":[["Medium"]],"data4":[["Shirt"]],"data5":[["Token2"]]},{"data1":[["Washington Sky"]],"data2":[["1399"]],"data3":[["Medium"]],"data4":[["Shirt"]],"data5":[["Token1"]]},{"data1":[["Oranged V"]],"data2":[["1650"]],"data3":[["Medium"]],"data4":[["Shirt"]],"data5":[["Token4"]]},{"data1":[["Columbia Cantonment"]],"data2":[["1799"]],"data3":[["Medium"]],"data4":[["Shirt"]],"data5":[["Token5"]]}]
      }
      //console.log("Received from Server: ",data.message);
      let names = [],prices = [],sizes = [];
      for (let index=0;index<=data.message.length-1;index++){
        names.push(data.message[index].data1[0][0]);prices.push(data.message[index].data2[0][0]);sizes.push([data.message[index].data3[0][0]]);
        tokens_array.push([data.message[index].data5[0][0]]);
      }
      setProductName(names);setProductPrice(prices);setProductSize(sizes);setTokens(tokens_array)
    }
    useEffect(()=>{getData();},[]);
    function callback1(){
      if (show_product_info==false){setshowBot(true);setBotOpacity(0);setTopPosition("-120px")}
    }
    function callback1_2(){setshowBot(false);setBotOpacity(1);setFilteredOrders(false);setTopPosition("0px");}
    function filteredOrders(){
      let images = [];
      if (prompt_ref.current){
        for (let index=0;index<=tokens.length-1;index++){
          if ((tokens[index][0].includes(prompt_ref.current.value))){
            images.push(
              <img src={`/${product_name[index]}.png`} className="Shirts" onError={handleError} onClick={displayShirtInfo} id={`Shirt${index}`} onMouseEnter={animateShirt} onMouseLeave={reverseAnimateShirt}></img>,
              <div className="Prices">Rs. {product_price[index]}</div>,
              <div style={{marginTop:"120px"}}>
                <div style={{width:"90px",height:"38px",backgroundColor:"rgba(2, 2, 54, 1)",cursor:"default",display:"flex",justifyContent:"center",fontSize:"medium",alignItems:"center",borderRadius:"11px"}} onMouseEnter={colorButton2} onMouseLeave={discolorButton2} onClick={switchtoDesigning} id={`${index}`}>Design it</div>
              </div>
            );
          }
        }
        if (images.length<=0){
          return(
                  <div>
                    <div style={{background:"none",fontSize:"xx-large",fontWeight:"750",position:"relative",left:"50vw"}}>Not Found</div>
                    <div style={{position:"relative",left:"45vw"}}>
                       <DotLottieReact
                       src="https://lottie.host/b30df4df-b2d5-47dd-9c2f-cba06c25e817/G3hpHh1Nu9.lottie"
                       loop
                       className="robot2"
                       autoplay={true}
                       style={{width:"25vw",height:"25vw"}}/>
                    </div>
                  </div>
                )
        }
        return images; 
      }
    }
    function showBotDesc(){
      let description = 
          [<div className="desc1" style={{width:"30vw"}}>
              Don't Want to Search? Ask AI Bot to Find Product
          </div>,
          <div style={{backgroundColor:"rgb(14,14,14)",width:"30vw",height:"20vh",display:"flex",justifyContent:"center",alignItems:"end",borderRadius:"10px",marginLeft:"4%",position:"fixed"}}>
            <input placeholder="Enter Your Desire." style={{backgroundColor:"rgb(25,25,25)",width:"90%",height:"45%",borderRadius:"17px",border:"1px solid black",marginBottom:"13px",fontSize:"x-small",fontFamily:`"Saira",sans-serif`,fontWeight:"1"}} ref={prompt_ref} onKeyDown={(event)=>{if (event.key=="Enter"){setFilteredOrders(true);}}} onChange={(event)=>{setFilteredOrders(false);}}></input>
          </div>,
          <div><img src={`/close_icon.png`} style={{width:"2vh",height:"2vh",marginLeft:"33%",position:"fixed"}} onClick={callback1_2}></img></div>,
          <div><img src="/send_icon.png" style={{width:"2.5vh",height:"2.5vh",marginLeft:"35%",position:"fixed",marginTop:"120px"}} onClick={()=>{setFilteredOrders(true);}}></img></div>
          ]
      return description;
    }
    /*Don't Change the Code.*/
    async function getResponse(){
      let fetching = await fetch("/api/data");
      let response = await fetching.json();
      return response;
    }
    //localStorage.setItem("product_name",JSON.stringify(product_name));localStorage.setItem("product_price",JSON.stringify(product_price));localStorage.setItem("product_size",JSON.stringify(product_size));
    function displayShirtInfo(event){
      /*name duration timing-function delay iteration-count direction fill-mode;*/
      //event.target.style.animation = "shirt_animation 600ms ease-out 0s 1 alternate forwards"
      if ((username!=""&&username!=null)){
        showProductInfo(true);
        setProductId(event.target.id[event.target.id.length-1]);setReverseAnimation("product_info_animation 1.5s ease-out 0s 1 alternate forwards");
      }
      else{showWarning(true);}
    }
    async function sendCartData(data){
      const fetching = await fetch("/api/cart",{
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify({"products_to_cart":{data0:data[0],data1:data[1],data2:data[2]},"username":`${username}`})
      })
      const response = await fetching.json();
      return response;
    }
    async function carttheProduct(data){
      let cart_data = await sendCartData(data);
      console.log("Cart Data: ",cart_data);console.log("Cart 0: ",data[0]);
    }
    async function saveCartProducts(event){
      cart_products[0].push(product_name[product_id]);cart_products[1].push(product_price[product_id]);cart_products[2].push(product_size[product_id]);
      carttheProduct(cart_products);console.log("Cart Product Array: ",cart_products);
      //setTimeout(()=>{window.location.href = "/cart";},5000);
    }
    async function fetchOffer(){
        const fetching = await fetch("https://e-galaxy-server.up.railway.app/api/get_discount");
        const response = await fetching.json();
        return response;
    }
    async function getOffer(){
        let offer_data = await fetchOffer();
        if (offer_data.profile_name==username&&offer_data.offer!=discount_offer&&!(offer_data.product_details)){
          console.log("Offer Data: ",offer_data);setOffer(offer_data.offer);
        }
        if (offer_data.final_offer==""&&show_final_deal==true){setDealCompleted(true);console.log("Deal COmpleted.")}
    }
    if (show_offer_board==true){setInterval(()=>{getOffer();},3000);}
    async function getDiscountResponse(){
      const fetching = await fetch("https://e-galaxy-server.up.railway.app/api/get_discount",{
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify({offer:`${discount_offer}`,profile_name:`${username}`,product_details:`${[product_name[product_id],product_price[product_id],product_size[product_id]]}`})
      });
      const response = await fetching.json();
      return response;
    }
    async function sendDiscountResponse(){
        let data = await getDiscountResponse();
        console.log("Discount Offer Data from Server: ",data);setShowFinalDeal(true);
    }
    async function getDiscountResponse2(){
      const fetching = await fetch("https://e-galaxy-server.up.railway.app/api/get_discount",{
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify({offer:`${offer}`,profile_name:`${username}`,final_offer:""})
      });
      const response = await fetching.json();
      return response;
    }
    async function sendFinalOffer(){
      let data = await getDiscountResponse2();
      console.log("Final Offer Sent: ",discount_offer);setShowFinalDeal(false);
    }
    async function getDiscount(){
      showOfferBoard(true);doReverseAnimation();
    }
    function animateShirt(event){
      event.target.style.animation = "shirt_animation 600ms ease-out 0s 1 alternate forwards"
    }
    function reverseAnimateShirt(event){
      event.target.style.animation = "reverse_shirt_animation 600ms ease-out 0s 1 alternate forwards"
    }
    function colorButton1(event){event.target.style.backgroundColor = "rgb(120,120,255)"}
    function colorButton2(event){event.target.style.backgroundColor = "rgb(120,120,255)"}
    function colorButton3(event){event.target.style.backgroundColor = "rgb(120,120,255)"}
    function discolorButton1(event){
      event.target.textContent = "Buy Now"
      event.target.style.backgroundColor = "rgba(2, 2, 54, 1)"
    }
    function discolorButton2(event){event.target.style.backgroundColor = "rgba(2, 2, 54, 1)"}
    function discolorButton3(event){event.target.style.backgroundColor = "rgba(2, 2, 54, 1)"}
    function returnSizes(){
      let list = [];
      if (String(product_size[product_id]).includes("2X")){list.push("XXL, ");}
      if (String(product_size[product_id]).includes("1X")){list.push("XL, ");}
      if (String(product_size[product_id]).includes("Large")){list.push("L, ");}
      if (String(product_size[product_id]).includes("Medium")){list.push("M, ");}
      if (String(product_size[product_id]).includes("Small")){list.push("S");}
      return list;
    }
    function displayProductInfo(){
      const info = <div style={{marginLeft:"-35px",fontSize:"x-large",marginTop:"-55px",opacity:"0",animation:reverse_animation,backgroundColor:"",width:"40vw",position:"relative",top:`${top_position}`}}>
        <img src="/close_icon.png" style={{width:"2vh",height:"2vh"}} onClick={doReverseAnimation}></img>
        <div>{product_name[product_id]}</div>
        <div>Price: Rs. {product_price[product_id]}</div>
        <div>Sizes: {returnSizes()}</div>
        <div className="Interaction_Buttons" style={{display:"flex",gap:"3px",marginLeft:"0px",marginTop:"7px"}}>
          <div id="Buy" style={{width:"13vh",height:"5vh",backgroundColor:"rgba(2, 2, 54, 1)",borderRadius:"25px",border:"none",display:"flex",justifyContent:"center",alignItems:"center",fontSize:"xx-small"}} onMouseEnter={colorButton1} onMouseLeave={discolorButton1}><Link href={{pathname:"/buy",query:{name:`${product_name[product_id]}`,price:`${product_price[product_id]}`,size:`${product_size[product_id][0]}`,"username":`${username}`,"phone_number":`${phone_number}`}}}>Buy Now</Link></div>
          {/*<div id="Try" style={{width:"13vh",height:"5vh",backgroundColor:"rgba(2, 2, 54, 1)",borderRadius:"25px",border:"none",display:"flex",justifyContent:"center",alignItems:"center",fontSize:"xx-small"}} onMouseEnter={colorButton2} onMouseLeave={discolorButton2}><Link href={{pathname:"/product-buyers",query:{name:`${product_name[product_id]}`,price:`${product_price[product_id]}`,size:`${product_size[product_id]}`,username:`${username}`,"order_number":`${order_number}`}}}>Buyers</Link></div>*/}
          <div id="Cart" style={{width:"13vh",height:"5vh",backgroundColor:"rgba(2, 2, 54, 1)",borderRadius:"25px",border:"none",display:"flex",justifyContent:"center",alignItems:"center",fontSize:"xx-small"}} onMouseEnter={colorButton3} onMouseLeave={discolorButton3} onClick={saveCartProducts}>Cart it</div>
          {/*<div id="Get Discount" style={{fontSize:"xx-small",width:"13vh",height:"5vh",backgroundColor:"rgba(2, 2, 54, 1)",borderRadius:"25px",border:"none",display:"flex",justifyContent:"center",alignItems:"center"}} onMouseEnter={colorButton3} onMouseLeave={discolorButton3} onClick={getDiscount}>Get Discount</div>*/}
        </div>
        </div>
      return info;
    }
    function handleError(error){
      error.target.style.display = "none"
    }
    async function getResponse3(index){
      const fetching = await fetch("/api/designing",{
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify({"product_details":[product_name[index],product_price[index],product_size[index]],"username":`${username}`})
      })
      const response = await fetching.json();
      return response;
    }
    async function switchtoDesigning(event){
      if (username!=""&&username!=null){
        let data = await getResponse3(event.target.id);
        window.location.href = "/designing"
      }
    }
    function showImages(){
      let images = [];
      for (let index=product_name.length-1;index>=0;index--){
        images.push(
          <img src={`/${product_name[index]}.png`} className="Shirts" onError={handleError} onClick={displayShirtInfo} id={`Shirt${index}`} onMouseEnter={animateShirt} onMouseLeave={reverseAnimateShirt} style={{zIndex:"1"}}></img>,
          <div className="Prices">Rs. {product_price[index]}</div>,
          <div style={{marginTop:"120px"}}>
            <div style={{width:"90px",height:"38px",backgroundColor:"rgba(2, 2, 54, 1)",cursor:"default",display:"flex",justifyContent:"center",fontSize:"medium",alignItems:"center",borderRadius:"11px"}} onMouseEnter={colorButton2} onMouseLeave={discolorButton2} onClick={switchtoDesigning} id={`${index}`}>Design it</div>
          </div>
        );
      }
      return images;
    }
    function doReverseAnimation(){
      setReverseAnimation("reverse_animation 600ms ease-out 0s 1 alternate forwards");showProductInfo(false);
    }
    function setValue(event){setDiscountOffer(event.target.value);}
    async function handleInputKey(event){console.log("Key: ",event.key);}
    function vanishBoard(){showOfferBoard(false);console.log(show_offer_board);setDealCompleted(false);setOffer("");setDiscountOffer("");}
    // <div id="Cart" style={{width:"11vh",height:"7vh",backgroundColor:"rgba(2, 2, 54, 1)",borderRadius:"25px",border:"none",display:"flex",justifyContent:"center",alignItems:"center"}} onMouseEnter={colorButton3} onMouseLeave={discolorButton3}><Link href={{pathname:"/cart",query:{name:`${product_name[product_id]}`,price:`${product_price[product_id]}`,size:`${product_size[product_id]}`}}}>Cart it</Link></div>
    function displayOfferValue(){
      if (offer!=discount_offer){return <div style={{width:"25vw",height:"20vh",backgroundColor:"rgb(12,12,12)",borderRadius:"20px",display:"flex",justifyContent:"center",alignItems:"center"}} className="message_board">
        <div style={{width:"81%",height:"81%",cursor:"default",backgroundColor:"rgb(30,30,30)",borderRadius:"19px"}}>
          <div style={{display:"inline-block",marginTop:"25px",marginLeft:"17px"}}>
            <div>Our Offer: </div>
            <div>Rs.{offer}</div>
            <div style={{backgroundColor:"rgba(2, 2, 54, 1)",cursor:"default",display:"flex",justifyContent:"center",fontSize:"medium",alignItems:"center",borderRadius:"7px",width:"75%",height:"52%",position:"relative",top:"65px",left:"-56%"}} onMouseEnter={colorButton2} onMouseLeave={discolorButton2} onClick={sendFinalOffer}><Link href={{pathname:"/buy",query:{name:`${product_name[product_id]}`,price:`${offer}`,size:`${product_size[product_id][0]}`}}}>Okay</Link></div>
          </div>
        </div>
      </div>}
    }
    function discountedProducts(){
      let images = [];
      if (discount_code.includes("doc3qx")){
        //setCodeAccurated(true);
        for (let index=0;index<=tokens.length-1;index++){
          if (index%2==0){
            images.push(
              <img src={`/${product_name[index]}.png`} className="Shirts" onError={handleError} onClick={displayShirtInfo} id={`Shirt${index}`} onMouseEnter={animateShirt} onMouseLeave={reverseAnimateShirt}></img>,
              <div style={{position:"relative",width:"150px",fontSize:"smaller",height:"120px"}}>Rs. {product_price[index]+800} {"↓ -"} Rs. {product_price[index]}</div>,
              <div style={{marginTop:"120px"}}>
                <div style={{width:"90px",height:"38px",backgroundColor:"rgba(2, 2, 54, 1)",cursor:"default",display:"flex",justifyContent:"center",fontSize:"medium",alignItems:"center",borderRadius:"11px",marginLeft:"21px"}} onMouseEnter={colorButton2} onMouseLeave={discolorButton2} onClick={switchtoDesigning} id={`${index}`}>Design it</div>
              </div>
            );
          }
        }
      }
      if (discount_code.includes("poc5mn")){
        //setCodeAccurated(true);
        for (let index=0;index<=tokens.length-1;index++){
          if (index%2!=0){
            images.push(
              <img src={`/${product_name[index]}.png`} className="Shirts" onError={handleError} onClick={displayShirtInfo} id={`Shirt${index}`} onMouseEnter={animateShirt} onMouseLeave={reverseAnimateShirt}></img>,
              <div style={{position:"relative",width:"150px",fontSize:"smaller",height:"120px"}}>Rs. {product_price[index]+800} {"↓ -"} Rs. {product_price[index]}</div>,
              <div style={{marginTop:"120px"}}>
                <div style={{width:"90px",height:"38px",backgroundColor:"rgba(2, 2, 54, 1)",cursor:"default",display:"flex",justifyContent:"center",fontSize:"medium",alignItems:"center",borderRadius:"11px",marginLeft:"21px"}} onMouseEnter={colorButton2} onMouseLeave={discolorButton2} onClick={switchtoDesigning} id={`${index}`}>Design it</div>
              </div>
            );
          }
        }
      }
      return images;
    }
    useEffect(()=>{showWarning(false);},[])
    console.log("Show Orders: ",show_filtered_orders);
    //useEffect(()=>{if (typeof window !== "undefined"){localStorage.setItem("order_number",order_number);}},[]);
    return(
        <>
          <div style={{width:"100vw",height:"100vh",overflow:"hidden"}}>
            <video src="/Room6.mp4" autoPlay muted playsInline loop className="Room6_Video" style={{height:"150vh"}}></video>
          </div>
          <div className="Content" style={{overflowY:"hidden"}}>
            <div className="Logo" style={{display:"flex",marginLeft:"2vw",marginTop:"9vh",gap:"-10px"}}>
              <img src="/galaxia_logo.png" width={"62px"} height={"62px"} style={{marginTop:"5px",borderRadius:"50px"}}></img>
              <h1 style={{fontWeight:"1",marginLeft:"15px",marginTop:"15px"}}>E-Galaxy</h1>
            </div>
            <div className="Product_Image">
              {(show_filtered_orders==false&&show_discounted_products==false)&&showImages()}
              {(show_filtered_orders==true&&show_discounted_products==false)&&filteredOrders()}
              {(show_discounted_products==true)&&discountedProducts()}
            </div>
            <div className="Product_Information">
              {show_product_info==true&&displayProductInfo()}
              {show_warning==true&&<div style={{animation:"warning_animation 800ms ease-in 0s 1 alternate forwards",opacity:".3",position:"relative",left:"-200px"}}>Please Login First to View and Buy Clothes.</div>}
            </div>
            <div style={{position:"relative",top:"2vh"}}>
              <div style={{opacity:`${bot_opacity}`}}>
                <DotLottieReact
                  src="https://lottie.host/447ddac1-dd85-4f68-9032-47e91a6b61dc/lXt531k5Q2.lottie"
                  loop
                  className="robot"
                  autoplay={true}
                  onMouseEnter={callback1}
                />
              </div>
              {showBot==true?showBotDesc():""}
              {show_discount_code==true&&
              <div style={{display:"flex",justifyContent:"center",position:"relative",top:"21vh",marginTop:"70px"}}>
                <img src="/close_icon.png" style={{width:"2vh",position:"relative",top:"-20px",height:"2vh"}} onClick={()=>{showDiscountCode(false);showEnterButton(false);showDiscountedProducts(false);setCodeAccurated(false);}}></img>
                <div style={{backgroundColor:"rgb(15,15,15)",marginLeft:"15px",boxShadow:"0px 0px 6px 2px rgb(255,255,255)",width:"143px",height:"80px",borderRadius:"19px",display:"flex",justifyContent:"center",alignItems:"center"}}><input style={{backgroundColor:"rgb(35,35,35)",border:"none",borderRadius:"19px",width:"86%",height:"70%",fontFamily:`"Saira",sans-serif`,fontWeight:"1"}} className="discount_input" onChange={()=>{setValue("");}} placeholder="Enter Discount Code:" ref={discount_ref} onKeyDown={(event)=>{
                  let array = [];
                  showEnterButton(true);setDiscountCode(event.target.value);
                  console.log("Value:",event.key);
                  if (event.key=="Enter"){
                    if (discount_code.includes("doc3qx")||discount_code.includes("poc5mn")){
                      //product_price[product_price.length-1]
                      if (product_price[0]>1398){
                        for (let index=0;index<=tokens.length-1;index++){array.push(product_price[index]-800);}
                        setProductPrice(array);console.log("Product Prices: ",product_price);
                      }
                    }
                    showDiscountedProducts(true);console.log("Condition Satisfied.",show_discounted_products);
                  }
                }}></input></div>
                {show_enter_button==true&&<div><img src="/send_icon.png" style={{width:"2.5vh",height:"2.5vh",position:"relative",left:"20px",top:"30px"}} onClick={()=>{
                  let array = [];
                  if (discount_code.includes("doc3qx")||discount_code.includes("poc5mn")){
                    //product_price[product_price.length-1]
                    if (product_price[0]>1398){
                      for (let index=0;index<=tokens.length-1;index++){array.push(product_price[index]-800);}
                      setProductPrice(array);console.log("Product Prices: ",product_price);
                    }
                  }
                  showDiscountedProducts(true);
                }}></img></div>}
              </div>
              }
            </div>
            <div>
              {show_offer_board==true&&<img src={"/close_icon.png"} style={{width:"2vh",height:"2vh",marginLeft:"5px",position:"relative",top:"-100px",zIndex:"150"}} onClick={vanishBoard}></img>}
            {
            show_offer_board==true&&<div style={{marginTop:"-15vw",zIndex:"65"}}>
                <div className="offer_board" style={{height:"100vh"}}><div style={{width:"39%",height:"25%",backgroundColor:"rgb(12,12,12)",borderRadius:"20px",marginLeft:"18px",color:"white",zIndex:"100",cursor:"default"}}>
                  <div style={{borderRadius:"12px",border:"0px solid white",width:"60%",height:"25%",display:"flex",position:"relative",top:"10%",left:"10px"}}><p style={{marginLeft:"10px",fontSize:"2vw",marginTop:"20px"}}>Enter Your Offer Below:</p></div>
                  <div style={{borderRadius:"12px",border:"0px solid white",width:"20%",height:"25%",display:"flex",position:"relative",top:"16%",left:"10px"}}><input className="offer_input" onChange={setValue} style={{marginLeft:"10px",fontSize:"80%",marginTop:"20px",border:"none",width:"120px",height:"60px",backgroundColor:"rgb(21,21,21)",fontFamily:`"Saira",sans-serif`}} placeholder={`${product_price[product_id]}Rs.`} onKeyDown={handleInputKey}></input></div>
                  <div style={{display:"flex",marginLeft:"45%",marginTop:"2%",gap:"15px"}}>
                    <div style={{backgroundColor:"rgba(2, 2, 54, 1)",width:"145%",height:"30px",fontSize:"10px",display:"flex",justifyContent:"center",alignItems:"center",borderRadius:"7px",position:"relative",left:"-45%",top:"130px"}} onMouseEnter={colorButton1} onMouseLeave={discolorButton2} onClick={sendDiscountResponse}>Send Offer</div>
                  </div>
                </div></div>
              </div>}</div>
            {(show_offer_board==true&&offer!="")&&<div style={{position:"relative",left:"75vw",top:"-100vh",width:"50px",height:"50px"}}>{displayOfferValue()}</div>}
          </div>
          {deal_completed==true&&
              <div className="Content">
                <div style={{width:"25vw",height:"20vh",backgroundColor:"rgb(12,12,12)",borderRadius:"20px",display:"flex",justifyContent:"center",alignItems:"center",fontSize:"medium",position:"relative",left:"75vw",top:"-50vh"}} className="message_board">
                  <div style={{width:"81%",height:"81%",cursor:"default",backgroundColor:"rgb(30,30,30)",borderRadius:"19px"}}>
                    <div style={{display:"inline-block",marginTop:"25px",marginLeft:"17px"}}>
                      <div>Deal Completed on: </div>
                      <div>Rs.{offer}</div>
                      <div style={{backgroundColor:"rgba(2, 2, 54, 1)",cursor:"default",display:"flex",justifyContent:"center",fontSize:"medium",alignItems:"center",borderRadius:"7px",width:"75%",height:"52%",position:"relative",top:"65px",left:"-30%"}} onMouseEnter={colorButton2} onMouseLeave={discolorButton2} onClick={sendFinalOffer}><Link href={{pathname:"/buy",query:{name:`${product_name[product_id]}`,price:`${offer}`,size:`${product_size[product_id][0]}`}}}>Okay</Link></div>
                    </div>
                  </div>
                </div>
              </div>
          }
        </>
    );
}
