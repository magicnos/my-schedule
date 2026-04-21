import { prisma } from "@/lib/prisma";
import { getGoogleCalendarClient } from "@/lib/google";
import { CalendarDays, Clock, MapPin, ChevronRight } from 'lucide-react';

async function getEvents() {
  const admin = await prisma.user.findFirst({
    include: { accounts: true }
  });

  if (!admin) return [];

  try {
    const calendar = await getGoogleCalendarClient(admin.id);
    const res = await calendar.events.list({
      calendarId: 'primary',
      timeMin: new Date().toISOString(),
      maxResults: 10,
      singleEvents: true,
      orderBy: 'startTime',
    });
    return res.data.items || [];
  } catch (e) {
    return [];
  }
}

export default async function HomePage() {
  const events = await getEvents();

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <header className="text-center space-y-4 py-8">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
          Schedules
        </h1>
        <p className="text-slate-500 max-w-lg mx-auto text-lg">
          Google Calendarから同期された最新のスケジュールです。
        </p>
      </header>

      {/* Main List */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-sm font-bold text-slate-400 uppercase tracking-widest px-2">
          <CalendarDays size={16} />
          <span>Upcoming Events</span>
        </div>

        <div className="grid gap-6">
          {events.length === 0 ? (
            <div className="card p-16 text-center space-y-4">
              <div className="bg-slate-50 p-4 rounded-full w-fit mx-auto">
                <Clock className="text-slate-300" size={32} />
              </div>
              <div className="space-y-1">
                <p className="font-bold text-lg text-slate-900">表示できる予定がありません</p>
                <p className="text-slate-400">管理者がログインして連携を完了してください。</p>
              </div>
            </div>
          ) : (
            events.map((event: any) => {
              const start = event.start?.dateTime || event.start?.date;
              const date = new Date(start);
              
              return (
                <div key={event.id} className="card group hover:ring-2 hover:ring-blue-100 hover:border-blue-200 transition-all cursor-default">
                  <div className="p-6 sm:p-8 flex flex-col sm:flex-row gap-6">
                    {/* Date Badge */}
                    <div className="sm:w-20 flex-shrink-0 flex sm:flex-col items-center justify-center bg-blue-50 rounded-2xl py-3 px-4 sm:px-0">
                      <span className="text-blue-600 font-bold text-2xl sm:text-3xl">
                        {date.getDate()}
                      </span>
                      <span className="text-blue-500 font-bold text-xs uppercase sm:mt-1 ml-2 sm:ml-0">
                        {date.toLocaleString('ja-JP', { month: 'short' })}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="flex-grow space-y-4">
                      <div>
                        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                          {event.summary}
                        </h2>
                        <div className="flex flex-wrap gap-4 mt-2 text-sm text-slate-500 font-medium">
                          <div className="flex items-center gap-1.5">
                            <Clock size={16} className="text-slate-400" />
                            {event.start?.dateTime 
                              ? `${date.toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit' })}` 
                              : '終日'}
                          </div>
                          {event.location && (
                            <div className="flex items-center gap-1.5">
                              <MapPin size={16} className="text-slate-400" />
                              {event.location}
                            </div>
                          )}
                        </div>
                      </div>
                      
                      {event.description && (
                        <p className="text-slate-600 text-sm leading-relaxed border-l-2 border-slate-100 pl-4 py-1">
                          {event.description}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center">
                      <ChevronRight className="text-slate-300 group-hover:translate-x-1 group-hover:text-blue-400 transition-all" />
                    </div>
                  </div>
                </div>
              )
            })
          )}
        </div>
      </div>
    </div>
  )
}
