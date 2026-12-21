import { connectDB } from "@/config/db";
import { openrouter, AI_MODEL } from "@/config/openroute";
import { ScreenConfig } from "@/config/schema";
import { GENERATION_SYSTEM_PROMPT } from "@/data/Prompt";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req:NextRequest) {
    const {projectId,screenId,oldCode,userInput }=await req.json();
    const USER_INPUT=`${oldCode} Make changes as per user Input in this code, Keeping design and style same. Do not change it. Just make user requested changes. UserInput is: +`+userInput
    try{
        const result_ai = await openrouter.chat.send({
            model: AI_MODEL,
            messages: [
                {
                    "role": "user",
                    "content": [
                        {
                            "type": "text",
                            "text": USER_INPUT
                        },
                    ]
                }
            ],
            stream: false, maxTokens: 8000
        });
        const code=result_ai?.choices[0]?.message?.content;
        await connectDB();
    const updateResult = await ScreenConfig.findOneAndUpdate(
        { projectId: projectId, screenId: screenId as string },
        { $set: { code: code as string } },
        { new: true }
    ).lean()
        return NextResponse.json(updateResult)
    }
    catch(e){
        console.error('AI route error:', e)
        return NextResponse.json({msg:'Error!'})
    }
}
