import { NextResponse } from "next/server";
import fs from "fs/promises";

let requests = [];
export async function POST(request){
    let message = await request.json();
    requests.push(message);
    await fs.writeFile("Request1.json",JSON.stringify(requests));
    return NextResponse.json(message);
}
export async function GET(request){
    const { searchParams } = new URL(request.url);
    const username = searchParams.get("username");
    const request1 = await fs.readFile("Request1.json","utf-8");
    const parsed_file = JSON.parse(request1);
    console.log("Username: ",username);console.log("Request1: ",request1);
    for (let index=0;index<=request1.length-1;index++){
        if (parsed_file[index].username==username){return NextResponse.json({"username":username,"request":parsed_file[index]});}
    }
}