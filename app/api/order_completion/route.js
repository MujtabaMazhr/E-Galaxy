import { NextResponse } from "next/server";
import fs from "fs/promises";

let list = [],order_completions = [];
let send_data = false,send_order = false,send_delivery = false;
export async function POST(request){
    let file = await request.json();
    const headers = {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
    };
    order_completions.push(file);console.log("file; ",file);
    send_order = true;
    await fs.writeFile("Orders_Completion.json",JSON.stringify(order_completions));
    return NextResponse.json(file,{headers});
}
export async function GET(request){
    let data = "",completed_order = "",deliveries = "";
    const headers = {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
    };
    try{
        completed_order = await fs.readFile("Orders_Completion.json","utf-8");
        send_order = true;
        //console.log("Completed Orders: ",completed_order,"Order Sent: ",send_order);
        if (send_order==true){
            console.log("COndition Satisfied.");
            return NextResponse.json({order_details:JSON.parse(completed_order)},{headers});
        }
    }
    catch(error){
        completed_order = "No Order Response",send_order = false;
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