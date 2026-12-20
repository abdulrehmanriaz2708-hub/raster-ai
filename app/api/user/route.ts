import { connectDB } from "@/config/db";
import { User } from "@/config/schema";
import { currentUser } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export async function POST() {
  const user = await currentUser();
  const email = user?.primaryEmailAddress?.emailAddress;

  if (!email) {
    return NextResponse.json({ msg: "Unauthorized" }, { status: 401 });
  }

  await connectDB();

  // If user already exists, return it
  const existingUser = await User.findOne({ email }).lean();
  if (existingUser) {
    return NextResponse.json(existingUser);
  }

  // Otherwise create a new user document
  const newUser = await User.create({
    email: email,
    name: user?.fullName || email,
  });

  return NextResponse.json(newUser.toObject());
}
