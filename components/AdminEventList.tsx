"use client"
import { Trash2, Edit } from 'lucide-react'

export default function AdminEventList({ initialEvents }: { initialEvents: any[] }) {
  return (
    <div className="bg-white border rounded-lg overflow-hidden">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">件名</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">日時</th>
            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">操作</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {initialEvents.map((event) => (
            <tr key={event.id}>
              <td className="px-6 py-4 whitespace-nowrap font-medium">{event.summary}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {new Date(event.start?.dateTime || event.start?.date).toLocaleString('ja-JP')}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                <button className="text-blue-600 hover:text-blue-900 mr-4">
                  <Edit size={18} className="inline" />
                </button>
                <button className="text-red-600 hover:text-red-900">
                  <Trash2 size={18} className="inline" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
