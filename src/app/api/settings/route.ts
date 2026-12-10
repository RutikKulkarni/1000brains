import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import SiteSettings from "@/models/SiteSettings";
import { auth } from "@/lib/auth";
import { DEFAULT_SETTINGS } from "@/lib/site-defaults";
import { revalidateSite } from "@/lib/revalidate";

// GET /api/settings — Get site settings (public)
export async function GET() {
  try {
    await connectDB();
    let settings = await SiteSettings.findOne();
    if (!settings) {
      // Return default settings if none exist
      settings = DEFAULT_SETTINGS;
    }
    return NextResponse.json(settings);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch settings" }, { status: 500 });
  }
}

// PUT /api/settings — Update site settings (admin only, upsert)
export async function PUT(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    await connectDB();
    const body = await request.json();
    const settings = await SiteSettings.findOneAndUpdate(
      {},
      body,
      { new: true, upsert: true }
    );
    revalidateSite();
    return NextResponse.json(settings);
  } catch (error) {
    return NextResponse.json({ error: "Failed to update settings" }, { status: 500 });
  }
}
