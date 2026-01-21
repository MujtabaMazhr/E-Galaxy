import { NextResponse } from "next/server";
import fs from "fs/promises";

let list = [],designs = [];
let send_data = false,send_order = false,send_delivery = false;
export async function POST(request){
    let file = await request.json();
    const headers = {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
    };
    designs.push(file);
    send_order = true;
    await fs.writeFile("Designing.json",JSON.stringify(designs,null,2));
    return NextResponse.json(file,{headers});
}
export async function GET(request){
    let design = "";
    const { searchParams } = new URL(request.url);
    const username = searchParams.get("username");
    const headers = {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
    };
    try{
        design = await fs.readFile("Designing.json","utf-8"),send_order = true;
        let json_file = JSON.parse(design);
        //console.log("Completed Orders: ",json_file,"Order Sent: ",send_order);
        for (let index=0;index<=json_file.length-1;index++){
            console.log("Usernames: ",json_file[index].username);
            if (json_file[index].username==username){
                console.log("COndition Satisfied. ");
                return NextResponse.json({product_details:JSON.parse(design)},{headers});
            }
        }
    }
    catch(error){
        design = "No Order Response",send_order = false;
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