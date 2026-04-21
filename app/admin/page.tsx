import { getServerSession } from "next-auth/next"
import { redirect } from "next/navigation"
import { getGoogleCalendarClient } from "@/lib/google"
import AdminEventList from "@/components/AdminEventList"
import { Plus } from "lucide-react"
import { authOptions } from "@/lib/auth"

export default async function AdminPage() {
  const session = await getServerSession(authOptions) as any;

  if (!session) {
    redirect("/admin/login")
  }

  let events = [];
  let error = null;

  try {
    const calendar = await getGoogleCalendarClient(session.user.id);
    const res = await calendar.events.list({
      calendarId: 'primary',
      maxResults: 20,
      singleEvents: true,
      orderBy: 'startTime',
    });
    events = res.data.items || [];
  } catch (e) {
    console.error("Calendar fetch error:", e);
    error = "Google Calendarとの連携に失敗しました。再ログインを試してください。";
  }

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">管理画面</h1>
          <p className="text-gray-500 text-sm mt-1">{session.user.email} としてログイン中</p>
        </div>
        <button className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors shadow-sm font-semibold">
          <Plus size={20} />
          <span>新規予定追加</span>
        </button>
      </div>

      {error ? (
        <div className="bg-red-50 border border-red-200 text-red-700 p-6 rounded-2xl mb-6">
          <h3 className="font-bold mb-1">エラーが発生しました</h3>
          <p>{error}</p>
        </div>
      ) : (
        <AdminEventList initialEvents={events} />
      )}
    </div>
  )
}
