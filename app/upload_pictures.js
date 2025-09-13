import {useState} from "react"

export default function uploadPictures(){
    let [show_picture,setshowPicture] = useState(false);
    function showPicture(){
        setshowPicture = true;
    }
    return(
        <>
          <div style={{width:"100vw",height:"100vh",display:"flex",justifyContent:"center"}}>
            <input type="file" onChange={showPicture}></input>
          </div>
          <div>{show_picture==true&&<img src="" width={"400px"} height={"400px"}></img>}</div>
        </>
    )
}