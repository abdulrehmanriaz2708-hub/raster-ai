import { connectDB } from "@/config/db";
import { openrouter, AI_MODEL, stripCodeFences } from "@/config/openroute";
import { Project, ScreenConfig } from "@/config/schema";
import { APP_LAYOUT_CONFIG_PROMPT, GENRATE_NEW_SCREEN_IN_EXISITING_PROJECT_PROJECT } from "@/data/Prompt";
import { currentUser } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";
const toText = (v: any) => (v == null || typeof v === "string" ? v : JSON.stringify(v));

export async function POST(req: NextRequest) {
    const { userInput, deviceType, projectId, oldScreenDescription, theme } = await req.json();

    let jsonResult: any;
    try {
        const result_ai = await openrouter.chat.send({
            model: AI_MODEL,
            messages: [
                {
                    role: 'system',
                    content: [
                        {
                            type: 'text',
                            text: oldScreenDescription ? GENRATE_NEW_SCREEN_IN_EXISITING_PROJECT_PROJECT.replace('{deviceType}', deviceType).replace('{theme}', theme) : APP_LAYOUT_CONFIG_PROMPT.replace('{deviceType}', deviceType)
                        }
                    ]
                },
                {
                    "role": "user",
                    "content": [
                        {
                            "type": "text",
                            "text": oldScreenDescription ? userInput + "Old Screen Description is:" + oldScreenDescription : userInput
                        },
                    ]
                }
            ],
            stream: false, maxTokens: 8000
        });
        const aiText = result_ai?.choices[0]?.message?.content as string;
        jsonResult = JSON.parse(stripCodeFences(aiText));
    } catch (e: any) {
        console.error("generate-config AI error:", e?.message ?? e);
        return NextResponse.json(
            { msg: "AI request failed: " + (e?.message ?? "unknown error") },
            { status: 500 }
        );
    }
    //save to db
    if (jsonResult) {
        await connectDB();
        //Update Project collection
        if (!oldScreenDescription) {
            await Project.updateOne(
                { projectId: projectId as string },
                {
                    $set: {
                        projectVisualDescription: toText(jsonResult?.projectVisualDescription),
                        projectName: toText(jsonResult?.projectName),
                        theme: toText(jsonResult?.theme)
                    }
                }
            )
        }
        //Insert every generated screen into the ScreenConfig collection
        const screensToSave = (jsonResult.screens ?? []).map((screen: any) => ({
            projectId: projectId,
            purpose: toText(screen?.purpose),
            screenDescription: toText(screen?.layoutDescription),
            screenId: screen?.id,
            screenName: toText(screen?.name)
        }))
        await ScreenConfig.insertMany(screensToSave)
        return NextResponse.json(jsonResult)
    }
    else {
        return NextResponse.json({ msg: "Try Again.." })
    }
}

export async function DELETE(req: NextRequest) {
    const projectId = req.nextUrl.searchParams.get('projectId');
    const screenId = req.nextUrl.searchParams.get('screenId');
    const user = await currentUser();
    if (!user) {
        return NextResponse.json({ msg: 'Un Authorized User', status: 404 })
    }
    await connectDB();
    await ScreenConfig.deleteOne({ screenId: screenId as string, projectId: projectId as string })
    return NextResponse.json({ msg: 'Screen Deleted' })
}
