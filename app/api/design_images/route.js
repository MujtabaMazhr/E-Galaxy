import { NextResponse } from "next/server";
import fs from "fs/promises";

let list = [],images = [];
let send_data = false,send_order = false,send_delivery = false;
export async function POST(request){
    let file = await request.json();
    const headers = {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
    };
    images.push(file);//console.log("file; ",file);
    send_order = true;
    await fs.writeFile("Design_Images.json",JSON.stringify(images));
    return NextResponse.json(file,{headers});
}
export async function GET(request){
    let data = "",design_images = "",deliveries = "";
    const headers = {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
    };
    try{
        design_images = await fs.readFile("Design_Images.json","utf-8");
        send_order = true;
        //console.log("Orders: ",design_images,"Order Sent: ",send_order);
        if (send_order==true){
            console.log("COndition Satisfied.");
            return NextResponse.json({order_details:JSON.parse(design_images)},{headers});
        }
    }
    catch(error){
        orders = "No Order Response",send_order = false;
        console.log("No Order Response:");
    }
}
export async function OPTIONS() {
    return NextResponse.json({}, {
        headers: {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
            'Access-Control-Allow-Headers': 'Content-Type',
        }
    });
}