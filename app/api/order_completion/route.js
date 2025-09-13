import { NextResponse } from "next/server";
import fs from "fs/promises";

let list = [],order_completions = [];
let send_data = false,send_order = false,send_delivery = false;
export async function POST(request){
    let file = await request.json();
    order_completions.push(file);console.log("file; ",file);
    send_order = true;
    await fs.writeFile("Orders_Completion.json",JSON.stringify(order_completions));
    return NextResponse.json(file);
}
export async function GET(request){
    let data = "",completed_order = "",deliveries = "";
    try{
        completed_order = await fs.readFile("Orders_Completion.json","utf-8");
        send_order = true;
        //console.log("Completed Orders: ",completed_order,"Order Sent: ",send_order);
        if (send_order==true){
            console.log("COndition Satisfied.");
            return NextResponse.json({order_details:JSON.parse(completed_order)});
        }
    }
    catch(error){
        completed_order = "No Order Response",send_order = false;
        console.log("No Order Response:");
    }
}