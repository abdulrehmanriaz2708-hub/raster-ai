import { connectDB } from "@/config/db";
import { openrouter, AI_MODEL } from "@/config/openroute";
import { ScreenConfig } from "@/config/schema";
import { APP_LAYOUT_CONFIG_PROMPT, GENERATION_SYSTEM_PROMPT } from "@/data/Prompt";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req:NextRequest) {
    const {projectId,screenId,screenName,purpose,screenDescription,projectVisualDescription}=await req.json();

    const userInput=`screen Name is: ${screenName},
    screen Purpose is: ${purpose},
    screen Description: ${screenDescription}
    `
    try{
    const result_ai = await openrouter.chat.send({
        model: AI_MODEL,
        messages: [
            {
                role: 'system',
                content: [
                    {
                        type: 'text',
                        text: GENERATION_SYSTEM_PROMPT
                    }
                ]
            },
            {
                "role": "user",
                "content": [
                    {
                        "type": "text",
                        "text": userInput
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
