import { NextResponse } from "next/server";
import fs from "fs/promises";

let list = [],orders = [];
let send_data = false,send_order = false,send_delivery = false;
export async function POST(request){
    let file = await request.json();
    list.push(file);
    send_data = true;
    await fs.writeFile("delivery_boys.json",JSON.stringify(list));
    return NextResponse.json(file);
}
export async function GET(request){
    let data = "",orders = "",deliveries = "";
    try{
        data = await fs.readFile("delivery_boys.json","utf-8");
        send_data = true;
        console.log("Data: ",data);
        if (send_data==true){return NextResponse.json({message: JSON.parse(data)});}
    }
    catch(error){
        data = "No Data Response",send_data = false;
        console.log("No Data Response:");
    }
}