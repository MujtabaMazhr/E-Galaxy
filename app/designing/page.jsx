"use client"
import { useState,useRef,useEffect } from "react"
import Link from "next/link";
import "./page.css"
import html2canvas from "html2canvas";

export default function Designing(){
    let [product_name,setProductName] = useState(""),[product_price,setProductPrice] = useState(""),[product_size,setProductSize] = useState(""),[design_sizes,setDesignSizes] = useState("");
    let array = [[],[],[]],[display_design,setDisplayDesign] = useState(false),[design_name,setDesignName] = useState("");
    let [show_images,setShowImages] = useState(false),[show_texts,setShowTexts] = useState(false),[show_designs,setShowDesigns] = useState(false),[top_margin,setTopMargin] = useState("-85vh"),[top_margin2,setTopMargin2] = useState(0);
    let [username,setUsername] = useState(""),[image1,setImage1] = useState(""),[show_image1,setShowImage1] = useState(false),[order_number,setOrderNumber] = useState(""),[phone_number,setPhoneNumber] = useState(""),[payment_method,setPaymentMethod] = useState("");
    useEffect(()=>{
      if (typeof window !== "undefined"){setUsername(localStorage.getItem("username"));}
      if (typeof window!="undefined"){
        setOrderNumber(localStorage.getItem("order_number"));
        if (order_number==null){setOrderNumber("1");}
      }
      if (typeof window !== "undefined"){setPhoneNumber(localStorage.getItem("phone_number"));}
    },[]);
    let images1_array = [],[images1,setImages1] = useState([]),[positionX,setPositionX] = useState(0),[positionY,setPositionY] = useState(0),[size,setSize] = useState(45),[top_position,setTopPosition] = useState(5);
    let [show_controls,setShowControls] = useState(false),[selected_image1,setSelectedImage1] = useState("Image"),[selected_image2,setSelectedImage2] = useState(""),[selected_image3,setSelectedImage3] = useState(""),[image3,setImage3] = useState(""),[selected_text,setSelectedText] = useState("");
    let [positionX2,setPositionX2] = useState(40),[positionY2,setPositionY2] = useState(-30),[size2,setSize2] = useState(10),[positionX3,setPositionX3] = useState(-10),[positionY3,setPositionY3] = useState(5),[size3,setSize3] = useState(50),[margin_top1,setMarginTop1] = useState(56),[margin_top2,setMarginTop2] = useState(-50),[variable,setVariable] = useState(0),[margin_top3,setMarginTop3] = useState("-210"),[margin_top4,setMarginTop4] = useState(0);
    let [fonts,setFonts] = useState([]),[text_position1,setTextPosition1] = useState([0,0,0]),[text_position2,setTextPosition2] = useState(75),[text_position3,setTextPosition3] = useState(1),[text_positionX1,setTextPositionX1] = useState([25,25,25]),[text_positionX2,setTextPositionX2] = useState(37),[text_positionX3,setTextPositionX3] = useState(37),[text_size,setTextSize] = useState([30,30,30]),[selected_color,setSelectedColor] = useState("white"),[display_image3,setDisplayImage3] = useState("");
    let [design,setDesign] = useState(""),[ask_addresses,askAddresses] = useState(false),[landmark,setLandmark] = useState(""),[address,setAddress] = useState(""),[show_button,setShowButton] = useState(false),[show_button2,setShowButton2] = useState(false);
    let input_refs = [useRef(),useRef()],list_refs = [useRef(),useRef(),useRef()],list_refs2 = [useRef(),useRef(),useRef(),useRef(),useRef()];
    useEffect(()=>{document.title = "E-Galaxy - Design Your Clothes"},[])
    async function fetchData(){
      const fetching = await fetch(`/api/designing?username=${username}`);
      const response = await fetching.json();
      return response;
    }
    async function getResponse(){
      let data = await fetchData();
      //console.log("Data Taken from Designing Server: ",data.product_details[0].product_details);
      for (let index=0;index<=data.product_details.length-1;index++){array[0].push(data.product_details[index].product_details[0]);array[1].push(data.product_details[index].product_details[1]);array[2].push(data.product_details[index].product_details[2]);}
      console.log("Prices Received: ",array[1]);
      setProductName(array[0]);setProductPrice(array[1]);setDesignSizes(array[2]);//setProductSize(array[2]);
    }
    getResponse();//console.log("Product Names: ",product_name);
    function displayDesign(event){
      setDisplayDesign(true);setDesignName(`${event.target.id}`);//console.log("Dispaly Design: ",display_design);console.log("Design Name: ",design_name);
      setTopMargin("-85vh");
    }
    function display_products(){
      let products = "";
      for (let index=0;index<=product_name.length-1;index++){
        products = <div><img src={`/${product_name[index]}.png`} style={{width:"80px",height:"80px",marginTop:"65px"}} id={product_name[index]} onClick={displayDesign}></img></div>
      }
      return products;
    }
    function add_image1(event){
      if (display_design==true){
        setImages1([event.target.id]);setShowImage1(true);setPositionY2(-65);
        setMarginTop2(-50-variable);
      }
    }
    function proceedControls1(event){
      setShowControls(true);console.log(event.target.id);setSelectedImage1(event.target.id);setSelectedImage2("");setSelectedImage3("");setSelectedText("");
    }
    function add_image2(event){
      setShowControls(true);console.log(event.target.id);setSelectedImage1("");setSelectedImage2(event.target.id);setSelectedImage3("");setMarginTop2(-75);
      setMarginTop2(-75);setSelectedText("");
    }
    function add_image3(event){
      setShowControls(true);console.log(event.target.id);setSelectedImage1("");setSelectedImage2("");setSelectedImage3("Design "+event.target.id);setSelectedText("");
      console.log("Selected Image3: ",selected_image3);
    }
    function showImages(){
      let images = [];
      for (let index=0;index<=25;index++){images.push(<img src={`/Designs/Image${index+1}.png`} style={{width:"40px",height:"40px",position:"relative"}} id={`Image${index+1}`} onClick={add_image1}></img>);}
      return images;
    }
    //console.log("Show Images: ",show_images);console.log("TOp Margin: ",top_margin);
    function close_box(){setShowImages(false);setMarginTop1(-51);}
    function handleImage2(event){
      console.log(event.target.files[0]);
      const image_url = URL.createObjectURL(event.target.files[0]);
      //console.log("URL: ",image_url);
      setImage1(image_url);
    }
    //<img src="/plus.png" style={{width:"30px",height:"30px"}} onClick={()=>{setPositionY(positionY+1);console.log(positionY);}}></img>
    function showControls(){
      return(
      <div style={{position:"relative",top:`${top_position-250}px`}}>
          <div style={{marginLeft:"-30px"}}>
             <div style={{marginLeft:"35px"}}>
                <script src="https://cdn.lordicon.com/lordicon.js"></script>
                {/*<lord-icon
                    src="https://cdn.lordicon.com/ueoydrft.json"
                    trigger="click"
                    colors="primary:#7166ee,secondary:#8930e8,tertiary:#a39cf4"
                    style={{width:"30px",height:"30px"}}
                    onClick={()=>{
                      if (selected_image1!=""){setPositionY(positionY+7);console.log(positionY);}
                      if (selected_image2!=""){setPositionY2(positionY2+4);console.log(positionY2);}
                      if (selected_text=="0"){setTextPosition1(prev=>prev.map((value,index)=>{return index==0?value+1:value}));console.log("0: ",text_position1[0]);}
                      if (selected_text=="1"){setTextPosition1(prev=>prev.map((value,index)=>{return index==1?value+1:value}));console.log(text_position1[1]);}
                      if (selected_text=="2"){setTextPosition1(prev=>prev.map((value,index)=>{return index==2?value+1:value}));console.log(text_position1[2]);}
                      if (selected_image3!=""){setPositionY3(positionY3+1);console.log(positionY3);}
                    }}
                >
                </lord-icon>*/}
                <img src="plus.png" style={{filter:"invert(1)",width:"20px",height:"20px"}} onClick={()=>{
                      if (selected_image1!=""){setPositionY(positionY+10);console.log(positionY);}
                      if (selected_image2!=""){setPositionY2(positionY2+7);console.log(positionY2);}
                      if (selected_text=="0"){setTextPosition1(prev=>prev.map((value,index)=>{return index==0?value+1:value}));console.log("0: ",text_position1[0]);}
                      if (selected_text=="1"){setTextPosition1(prev=>prev.map((value,index)=>{return index==1?value+1:value}));console.log(text_position1[1]);}
                      if (selected_text=="2"){setTextPosition1(prev=>prev.map((value,index)=>{return index==2?value+1:value}));console.log(text_position1[2]);}
                      if (selected_image3!=""){setPositionY3(positionY3+1);console.log(positionY3);}
                    }}></img>
             </div>
             <div style={{marginLeft:"35px"}}>
                  <script src="https://cdn.lordicon.com/lordicon.js"></script>
                  {/*<lord-icon
                      src="https://cdn.lordicon.com/hfacemai.json"
                      trigger="click"
                      colors="primary:#4030e8,secondary:#8930e8,tertiary:#a39cf4"
                      style={{width:"30px",height:"30px",marginTop:"15px"}}
                      onClick={()=>{
                        if (selected_image1!=""){setPositionY(positionY-7);console.log(positionY);}
                        if (selected_image2!=""){setPositionY2(positionY2-4);console.log(positionY2);}
                        if (selected_text=="0"){setTextPosition1(prev=>prev.map((value,index)=>{return index==0?value-1:value}));console.log(text_position1[0]);}
                        if (selected_text=="1"){setTextPosition1(prev=>prev.map((value,index)=>{return index==1?value-1:value}));console.log(text_position1[1]);}
                        if (selected_text=="2"){setTextPosition1(prev=>prev.map((value,index)=>{return index==2?value-1:value}));console.log(text_position1[2]);}
                        if (selected_image3!=""){setPositionY3(positionY3-1);console.log(positionY3);}
                      }}
                  >
                  </lord-icon>*/}
                  <img src="minus.png" style={{filter:"invert(1)",width:"20px",height:"20px"}}                       onClick={()=>{
                        if (selected_image1!=""){setPositionY(positionY-10);console.log(positionY);}
                        if (selected_image2!=""){setPositionY2(positionY2-7);console.log(positionY2);}
                        if (selected_text=="0"){setTextPosition1(prev=>prev.map((value,index)=>{return index==0?value-1:value}));console.log(text_position1[0]);}
                        if (selected_text=="1"){setTextPosition1(prev=>prev.map((value,index)=>{return index==1?value-1:value}));console.log(text_position1[1]);}
                        if (selected_text=="2"){setTextPosition1(prev=>prev.map((value,index)=>{return index==2?value-1:value}));console.log(text_position1[2]);}
                        if (selected_image3!=""){setPositionY3(positionY3-1);console.log(positionY3);}
                      }}></img>
               <div style={{position:"relative",left:"-45px",top:"-45px",width:"45px"}}>Pos Y</div>
             </div>
             <div style={{display:"flex",gap:"8px",display:"flex",marginTop:"-30px"}}>
                <div style={{position:"relative",top:"20px"}}>
                    <script src="https://cdn.lordicon.com/lordicon.js"></script>
                    {/*<lord-icon
                        src="https://cdn.lordicon.com/ueoydrft.json"
                        trigger="click"
                        colors="primary:#7166ee,secondary:#8930e8,tertiary:#a39cf4"
                        style={{width:"30px",height:"30px"}}
                        onClick={()=>{
                          if (selected_image1!=""){setPositionX(positionX+8);console.log(positionX);}
                          if (selected_image2!=""){setPositionX2(positionX2+2);console.log(positionX2);}
                          if (selected_text=="0"){setTextPositionX1(prev=>prev.map((value,index)=>{return index==0?value+1:value}));console.log(text_positionX1);}
                          if (selected_text=="1"){setTextPositionX1(prev=>prev.map((value,index)=>{return index==1?value+1:value}));console.log(text_positionX2);}
                          if (selected_text=="2"){setTextPositionX1(prev=>prev.map((value,index)=>{return index==2?value+1:value}));console.log(text_positionX3);}
                          if (selected_image3!=""){setPositionX3(positionX3+1);console.log(positionX3);}
                        }}
                    >                      
                    </lord-icon>*/}
                    <img src="plus.png" style={{filter:"invert(1)",width:"20px",height:"20px"}} onClick={()=>{
                          if (selected_image1!=""){setPositionX(positionX+8);console.log(positionX);}
                          if (selected_image2!=""){setPositionX2(positionX2+2);console.log(positionX2);}
                          if (selected_text=="0"){setTextPositionX1(prev=>prev.map((value,index)=>{return index==0?value+1:value}));console.log(text_positionX1);}
                          if (selected_text=="1"){setTextPositionX1(prev=>prev.map((value,index)=>{return index==1?value+1:value}));console.log(text_positionX2);}
                          if (selected_text=="2"){setTextPositionX1(prev=>prev.map((value,index)=>{return index==2?value+1:value}));console.log(text_positionX3);}
                          if (selected_image3!=""){setPositionX3(positionX3+1);console.log(positionX3);}
                        }}></img>
                </div>
                <div>
                  <script src="https://cdn.lordicon.com/lordicon.js"></script>
                  {/*<lord-icon
                      src="https://cdn.lordicon.com/hfacemai.json"
                      trigger="click"
                      colors="primary:#4030e8,secondary:#8930e8,tertiary:#a39cf4"
                      style={{width:"30px",height:"30px",position:"relative",top:"20px"}}
                      onClick={()=>{
                        if (selected_image1!=""){setPositionX(positionX-8);console.log(positionX);}
                        if (selected_image2!=""){setPositionX2(positionX2-2);console.log(positionX2);}
                          if (selected_text=="0"){setTextPositionX1(prev=>prev.map((value,index)=>{return index==0?value-1:value}));console.log(text_positionX1);}
                          if (selected_text=="1"){setTextPositionX1(prev=>prev.map((value,index)=>{return index==1?value-1:value}));console.log(text_positionX2);}
                          if (selected_text=="2"){setTextPositionX1(prev=>prev.map((value,index)=>{return index==2?value-1:value}));console.log(text_positionX3);}
                          if (selected_image3!=""){setPositionX3(positionX3-1);console.log(positionX3);}
                      }}
                  >
                  </lord-icon>*/}
                  <img src="minus.png" style={{filter:"invert(1)",width:"20px",height:"20px",position:"relative",top:"20px"}} onClick={()=>{
                        if (selected_image1!=""){setPositionX(positionX-8);console.log(positionX);}
                        if (selected_image2!=""){setPositionX2(positionX2-2);console.log(positionX2);}
                          if (selected_text=="0"){setTextPositionX1(prev=>prev.map((value,index)=>{return index==0?value-1:value}));console.log(text_positionX1);}
                          if (selected_text=="1"){setTextPositionX1(prev=>prev.map((value,index)=>{return index==1?value-1:value}));console.log(text_positionX2);}
                          if (selected_text=="2"){setTextPositionX1(prev=>prev.map((value,index)=>{return index==2?value-1:value}));console.log(text_positionX3);}
                          if (selected_image3!=""){setPositionX3(positionX3-1);console.log(positionX3);}
                      }}></img>
                </div>
             </div>
             <div style={{position:"relative",left:"-45px",top:"-15px",width:"49px"}}>Pos X</div>
          </div>
          <div className="Hello" style={{display:"flex",marginLeft:"-35px",marginTop:"-10px",gap:"10px"}}>
                <div style={{position:"relative",top:"20px"}}>
                    <script src="https://cdn.lordicon.com/lordicon.js"></script>
                    {/*<lord-icon
                        src="https://cdn.lordicon.com/ueoydrft.json"
                        trigger="click"
                        colors="primary:#7166ee,secondary:#8930e8,tertiary:#a39cf4"
                        style={{width:"30px",height:"30px"}}
                        onClick={()=>{
                          if (selected_image1!=""){setSize(size+1);console.log(size);setTopPosition(top_position-1);setTopMargin2(top_margin2+2);}
                          if (selected_image2!=""){setSize2(size2+1);console.log(size2);console.log("Top Position: ",top_position);}
                        }}
                    >                      
                    </lord-icon>*/}
                    <img src="plus.png" style={{position:"relative",top:"0px",width:"20px",height:"20px",filter:"invert(1)"}} onClick={()=>{
                          if (selected_image1!=""){setSize(size+3);console.log(size);setTopMargin2(top_margin2+2);}
                          if (selected_image2!=""){setSize2(size2+3);console.log(size2);console.log("Top Position: ",top_position);}
                        }}></img>
                </div>
                <div>
                    <script src="https://cdn.lordicon.com/lordicon.js"></script>
                    {/*<lord-icon
                        src="https://cdn.lordicon.com/hfacemai.json"
                        trigger="click"
                        colors="primary:#4030e8,secondary:#8930e8,tertiary:#a39cf4"
                        style={{width:"30px",height:"30px",position:"relative",top:"20px"}}
                        onClick={()=>{
                          if (selected_image1!=""){setSize(size-1);console.log(size);setTopPosition(top_position+1);setTopMargin2(top_margin2-2);}
                          if (selected_image2!=""){setSize2(size2-1);console.log(size2);}
                        }}
                    >
                    </lord-icon>*/}
                    <img src="minus.png" style={{position:"relative",top:"20px",width:"20px",height:"20px",filter:"invert(1)"}} onClick={()=>{
                          if (selected_image1!=""){setSize(size-3);console.log(size);setTopMargin2(top_margin2-2);}
                          if (selected_image2!=""){setSize2(size2-3);console.log(size2);console.log("Top Position: ",top_position);}
                        }}></img>
                </div>
          </div>
          <div style={{position:"relative",left:"-75px",top:"-15px",width:"30px"}}>Size</div>
      </div>
      )
    }
    function showImage1(){
      let array = [];
      for (let index=0;index<=images1.length-1;index++){array.push(<img src={`/Designs/${images1[index]}.png`} style={{width:`${size}px`,height:`${size}px`,position:"relative",marginTop:"-45px",left:`${positionX}px`,top:`${positionY}px`}} id={`${images1[index]}`} onClick={proceedControls1}></img>)}
      return array;
    }
    function addText(event){setFonts([...fonts,event.target.style.fontFamily]);console.log("Fonts: ",fonts);}
    function giveBorder(event){
      event.target.style.border = "1px solid white";
      setSelectedText(String(event.target.id));console.log("ID: ",selected_text);setSelectedImage1("");setSelectedImage2("");setSelectedImage3("");setShowControls(true);
      event.target.style.color = `${selected_color}`;
      console.log(selected_color);
    }
    function takeBorder(event){event.target.style.border = "0px";}
    function showFonts(){
      let text_fields = [];
      if (fonts.length>0){
        for (let index=0;index<=fonts.length-1;index++){
          text_fields.push(<input style={{fontFamily:`${fonts[index]}`,fontSize:`${text_size[index]}px`,background:"transparent",opacity:"1",border:"0px",position:"relative",left:`${text_positionX1[index]}vw`,top:`${text_position1[index]}vh`}} onClick={giveBorder} onMouseLeave={takeBorder} id={index} placeholder="Text"></input>);
        }
        return text_fields;
      }
    }
    function showImage3(event){setDisplayImage3(event.target.id);console.log(event.target.id);}
    function showDesigns(){
        let designs = [];
        for (let index=0;index<=25;index++){designs.push(<img src={`/Designs/Image${index+1}.png`} style={{width:`50px`,height:`50px`,position:"relative",left:`15vw`,top:`1vh`}} onClick={showImage3} id={`Image${index+1}`}></img>)}
        return designs;
    }
    const design_ref = useRef(null);
    async function handleDesign(){
      const canvas = await html2canvas(design_ref.current, {useCORS:true,scale:2})
      const data_url = canvas.toDataURL("image/png");
      //console.log("Design URL: ",data_url);
      const link = document.createElement("a");
      /*link.download = "Design.png";
      link.href = data_url;
      link.click();setDesign(link.href);*/
      setDesign(data_url);askAddresses(true);setOrderNumber(`${Number(order_number)+1}`);
      console.log(order_number);
      /*if (Number(order_number[String(order_number).length-1])>=9){
        setOrderNumber(`${order_number.slice(0,order_number.length-1)}`+`${0}`);
      }*/
     window.scrollY({top:"500px",behavior:"smooth"});
     if (typeof window != "undefined"){localStorage.setItem("order_number",order_number);}
    }
    async function getDesignResponse(){
      let fetching = await fetch("/api/design_images",{
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify({"product_name":`${product_name}`,"product_price":`${product_price}`,"product_size":`${product_size}`,"address":`${input_refs[0].current.value}`,"landmark":`${input_refs[1].current.value}`,"username":`${username}`,"design":`${design}`,"phone_number":`${phone_number}`,"payment_method":`${payment_method}`,"order_number":`${username.slice(0,3)}${order_number}`})
      })
      let response = await fetching.json();
      return response;
    }
    async function sendDesignToServer(event){
      event.target.textContent = "Placing Order"
      if (event.target.textContent!="Order Placed"){
          const data = await getDesignResponse();
          console.log("Data: ",data);
          event.target.textContent = "Order Placed";
      }
    }
    function checkValue(event){
      event.target.value!=""?setShowButton(true):setShowButton(false);
      event.target.value!=""?setAddress(event.target.value):setAddress("");
      console.log("Address: ",address);
    }
    function checkValue2(event){
      event.target.value!=""?setShowButton2(true):setShowButton2(false);
      event.target.value!=""?setLandmark(event.target.value):setLandmark("");
      console.log("Landmark: ",landmark);
    }
    function selectPaymentMethod(event){
      for (let index=0;index<=list_refs.length-1;index++){list_refs[index].current.style.listStyleType = "circle";}
      event.target.style.listStyleType = "disc";
      setPaymentMethod(event.target.textContent);console.log(event.target.textContent);
    }
    function selectSize(event){
      for (let index=0;index<=list_refs2.length-1;index++){
        //console.log("Ref Current Style: ",list_refs2[index].current);
        if (list_refs2[index].current){list_refs2[index].current.style.listStyleType = "circle";}
        if (typeof window != "undefined"){localStorage.setItem("order_number",order_number);}
      }
      setOrderNumber(`${Number(order_number)+1}`);console.log(order_number);
      event.target.style.listStyleType = "disc";
      setProductSize(event.target.textContent);//console.log(event.target.textContent);
      //console.log("Size Should get Selected..");
    }
    function showSizes(){
      let list = [];
      if (design_sizes[0][0].includes("2X")){list.push(<li ref={list_refs2[0]} onClick={selectSize}>XXL</li>);}
      if (design_sizes[0][0].includes("1X")){list.push(<li ref={list_refs2[1]} onClick={selectSize}>XL</li>);}
      if (design_sizes[0][0].includes("Large")){list.push(<li ref={list_refs2[2]} onClick={selectSize}>L</li>);}
      if (design_sizes[0][0].includes("Medium")){list.push(<li ref={list_refs2[3]} onClick={selectSize}>M</li>);}
      if (design_sizes[0][0].includes("Small")){list.push(<li ref={list_refs2[4]} onClick={selectSize}>S</li>);}
      return list;
    }
    return(
        <>
         <div ref={design_ref}>
          <div className="Container" style={{width:"100vw",height:"100vh"}} onDragOver={(e)=>e.preventDefault()}>
            {show_designs==false&&
            <div className="Logo" style={{display:"flex",marginLeft:"2vw",marginTop:"9vh",gap:"-10px"}}>
              <img src="/galaxia_logo.png" width={"62px"} height={"62px"} style={{marginTop:"5px",borderRadius:"50px"}}></img>
              <h1 style={{fontWeight:"1",marginLeft:"15px",marginTop:"15px"}}>E-Galaxy</h1>
            </div>
            }
            {(show_image1==true||image1!="")&&<div onClick={()=>{window.scrollTo({top:250,behavior:"smooth"});}}><div style={{display:"flex",alignItems:"center",justifyContent:"center",backgroundColor:"rgba(2, 2, 54, 1)",borderRadius:"11px",width:"100px",height:"39px",position:"relative",left:"69vw",top:"-20px",cursor:"pointer"}} onClick={handleDesign}><div>Order Now</div></div></div>}
            {show_designs==true&&<div style={{position:'relative',top:`-500px`,marginTop:"190px",animation:"texts_animation 1800ms ease-out 0s 1 alternate forwards",opacity:".2"}}>
                <div style={{width:"100vw",height:"35vh",background:"transparent",borderRadius:"13px",position:"relative",top:`0px`,display:"flex",flexWrap:"wrap",gap:"10px"}}>
                  <div style={{marginLeft:"-10vw",display:"flex",flexWrap:"wrap",gap:"20px"}}>{showDesigns()}</div>
                </div>
              </div>}
            {show_designs==true&&<img src={"/close_icon.png"} style={{width:"2vh",height:"2vh",position:"relative",top:"-500px",animation:"close_texts_animation 1800ms ease-out 0s 1 alternate forwards",opacity:".2"}} onClick={()=>{setShowDesigns(false);}}></img>}
            <div style={{display:"inline-block",flexWrap:"wrap",marginTop:`120px`,position:"relative",left:"83vw"}}>
              {display_products()}
              <div style={{backgroundColor:"rgba(72, 72, 72, 1)",width:"1px",height:"200vh",marginTop:"-250px"}}></div>
            </div>
            <div style={{marginTop:"-200vh"}}>
              <script src="https://cdn.lordicon.com/lordicon.js"></script>
              <div style={{marginTop:"55px",marginLeft:"5px"}} onClick={()=>{if (display_design==true){setShowImages(true);setMarginTop1(0)}}}>
                  <img src="/image_icon.png" style={{width:"25px",height:"25px",marginLeft:"25px",position:"relative",top:"-3px"}}></img>
                  <div style={{marginTop:"-35px",marginLeft:"60px"}}>Images</div>
              </div>
            </div>
            <div style={{display:'inline-block'}}>{showFonts()}</div>
            {display_image3!=""&&
              <div style={{position:"relative",left:"35vw",marginTop:`${margin_top4}px`}}>
                <img src={`/Designs/${display_image3}.png`} style={{width:`${size3}px`,height:`${size3}px`,position:"relative",left:`${positionX3}vw`,top:`${positionY3}vh`}} id={`${display_image3}`} onClick={add_image3}></img>
              </div>}
            <div style={{marginTop:"50px",display:"flex",justifyContent:"center"}}>
              {display_design==true&&<div>
                   <img src={`/${design_name}.png`} style={{width:`280px`,height:`280px`,marginLeft:"60px",marginTop:`${margin_top3}px`,position:"relative",top:"2cm"}}></img>
                </div>}
            </div>
          </div>
           {
           ask_addresses==true&&
           <div style={{marginTop:"30px",fontFamily:`"Saira",sans-serif`,fontWeight:"50",position:"relative",top:"-110px"}}>
             <div style={{display:"flex",justifyContent:"center"}}>Select Shirt Size</div>
             <div style={{display:"flex",justifyContent:"center",listStyleType:"circle",gap:"25px"}}>
                {showSizes()}
             </div>
           </div>
           }
          {
            show_images==true&&
              <div className="Input" style={{marginTop:`-90vh`}}>
                {show_images==true&&<img src={"/close_icon.png"} style={{width:"2vh",height:"2vh",position:"relative"}} onClick={close_box}></img>}
                {show_images==true&&<div style={{width:"138px",height:"60vh",backgroundColor:"rgb(20,20,20)",borderRadius:"13px",position:"relative",top:`0px`,animation:"images_animation 1800ms ease-out 0s 1 alternate forwards",opacity:".2",marginLeft:"-25vw"}}>{showImages()}</div>}
                {show_images==true&&
                <div style={{position:"relative",top:"-10px",animation:"images_animation 2000ms ease-out 0s 1 alternate forwards",opacity:".2",marginLeft:"-25vw"}}>
                  <div style={{fontSize:"10px",color:"black",backgroundColor:"white",borderRadius:"2vw",width:"130px",height:"30px",fontFamily:`"Saira",sans-serif`}}><div style={{position:"relative",top:"8px",opacity:".6"}}>Click to Upload Your Image</div><input type="file" style={{width:"100%%",opacity:"0",marginLeft:"-25px",position:"relative",top:"-5px"}} onChange={handleImage2} accept="image/*"></input></div>
                  <div style={{fontFamily:`"Saira",sans-serif`,fontWeight:"1",marginTop:"20px"}}></div>
                </div>
                }
              </div>
          }
          {show_images==true&&<div style={{position:"relative",top:"0vh",left:"75vw",fontFamily:`"Saira",sans-serif`,fontWeight:"1",cursor:"default"}}>{showControls()}</div>}
          {
            <div style={{marginTop:`${margin_top1}vh`}}>
              <div style={{position:"relative",top:"-420px",left:"27%",width:"50vw",display:"flex",justifyContent:"center"}}>{showImage1()}</div>
              {image1!=""&&<img style={{width:`${size2}vw`,height:`${size2}vw`,position:"relative",top:`${positionY2-top_margin2}vh`,left:`${positionX2}vw`}} src={`${image1}`} id="Custom_Image" onClick={add_image2}></img>}
            </div>
          }
         </div>
         {
         ask_addresses==true&&
         <>
            <div style={{marginTop:"-25vh",fontFamily:`"Saira",sans-serif`,fontWeight:"1",display:"flex",justifyContent:"center",marginTop:"-600px",zIndex:"100"}}>
               <img src={"/close_icon.png"} style={{zIndex:"300",width:"2vh",height:"2vh",marginTop:"15px",position:"relative",left:"285px"}} onClick={()=>{askAddresses(false);}}></img>
               <div style={{backgroundColor:"rgb(25,25,25)",opacity:"1",width:"300px",height:"350px",display:"flex",justifyContent:"center",zIndex:"100"}}>
                 <div style={{marginLeft:"10px",marginTop:"15px"}}>Place Your Custom and Premium Order:</div>
                 <div style={{display:"flex",flexDirection:"column",position:"relative",left:"-33%",top:"30%",height:"120px"}}>
                   <input type="text" className="address_input2" onChange={checkValue}  ref={input_refs[0]}  placeholder="Address:"></input>
                   <input type="text" className="address_input2" onChange={checkValue2} ref={input_refs[1]} placeholder="Landmark:"></input>
                   {(show_button2==true&&show_button==true&&payment_method!=""&&product_size!="")&&<div style={{backgroundColor:"rgba(2, 2, 54, 1)",borderRadius:"13px",display:"flex",justifyContent:"center",width:"100px",height:"55px",alignItems:"center",marginTop:"60px",marginLeft:"10px",cursor:"pointer"}} onClick={sendDesignToServer}>Place Order</div>}
                 </div>
               </div>
            </div>
            <div style={{display:"flex",justifyContent:"center",marginTop:"10px",fontFamily:`"Saira",sans-serif`,fontWeight:"1",zIndex:"100"}}>
              <div style={{listStyleType:"circle",display:"flex",gap:"40px",position:"relative",fontSize:"2vw"}}>
                <div>Select Payment Method: </div>
                <li ref={list_refs[0]} onClick={selectPaymentMethod}>Cash</li>
                <li ref={list_refs[1]} onClick={selectPaymentMethod}>Easypaisa/Jazzcash</li>
                <li ref={list_refs[2]} onClick={selectPaymentMethod}>Bank Account</li>
              </div>
            </div>
         </>
         }
         {<div style={{position:"relative",top:"-200px"}}>
            <div style={{width:"80vw",marginTop:"20px",fontFamily:'"Saira",sans-serif',fontWeight:"1"}}>Click the Uploaded or Displayed Image and Click on plus, minus icons to Take them to the Shirt.</div>
            <div style={{width:"80vw",marginTop:"20px",fontFamily:'"Saira",sans-serif',fontWeight:"1",display:"flex",gap:"20px"}}>
              <div>Don't Know How to display Designs on Shirt, </div>
              <Link href="/tutorial.mp4" style={{backgroundColor:"rgb(2,2,54)",borderRadius:"18px",width:"120px",height:"33%",display:"flex",justifyContent:"center",alignItems:"center"}}>Watch Tutorial</Link>
            </div>
         </div>}
        </>
    )
}
