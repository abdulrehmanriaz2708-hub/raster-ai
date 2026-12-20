import { connectDB } from "@/config/db";
import { Project, ScreenConfig } from "@/config/schema";
import { currentUser } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";

async function getEmail() {
  const user = await currentUser();
  return user?.primaryEmailAddress?.emailAddress;
}

export async function POST(req: NextRequest) {
  const { userInput, device, projectId } = await req.json();
  const email = await getEmail();
  if (!email) {
    return NextResponse.json({ msg: "Unauthorized" }, { status: 401 });
  }

  await connectDB();

  const projectCount = await Project.countDocuments({ userId: email });
  if (projectCount >= 20) {
    return NextResponse.json({ msg: "Projects Limit Exceeded Per User" });
  }

  const result = await Project.create({
    projectId: projectId,
    userId: email,
    device: device,
    userInput: userInput,
  });

  return NextResponse.json(result.toObject());
}

export async function GET(req: NextRequest) {
  const projectId = req.nextUrl.searchParams.get("projectId");
  const email = await getEmail();
  if (!email) {
    return NextResponse.json({ msg: "Unauthorized" }, { status: 401 });
  }

  try {
    await connectDB();

    // No projectId -> return all projects of this user (newest first)
    if (!projectId) {
      const result = await Project.find({ userId: email })
        .sort({ projectId: -1 })
        .lean();
      return NextResponse.json(result);
    }

    // With projectId -> return that project and its screens
    const projectDetail = await Project.findOne({
      projectId: projectId,
      userId: email,
    }).lean();
    const screenConfig = await ScreenConfig.find({ projectId: projectId })
      .sort({ _id: 1 })
      .lean();

    return NextResponse.json({
      projectDetail: projectDetail,
      screenConfig: screenConfig,
    });
  } catch (e) {
    return NextResponse.json({ msg: "Error" });
  }
}

export async function PUT(req: NextRequest) {
  const { projectName, theme, projectId, screenShot } = await req.json();
  const email = await getEmail();
  if (!email) {
    return NextResponse.json({ msg: "Unauthorized" }, { status: 401 });
  }

  await connectDB();

  const result = await Project.findOneAndUpdate(
    { projectId: projectId, userId: email },
    {
      $set: {
        projectName: projectName,
        theme: theme,
        screenshot: (screenShot as string) ?? null,
      },
    },
    { new: true }
  ).lean();

  return NextResponse.json(result);
}
