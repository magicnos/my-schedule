import { getServerSession } from "next-auth/next"
import { NextResponse } from "next/server"
import { getGoogleCalendarClient } from "@/lib/google"

export async function GET() {
  const session = await getServerSession() as any;
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const calendar = await getGoogleCalendarClient(session.user.id);
    const res = await calendar.events.list({
      calendarId: 'primary',
      timeMin: new Date().toISOString(),
      maxResults: 20,
      singleEvents: true,
      orderBy: 'startTime',
    });
    return NextResponse.json(res.data.items || []);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch calendar" }, { status: 500 });
  }
}
