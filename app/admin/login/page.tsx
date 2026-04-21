"use client"
import { signIn } from "next-auth/react"
import { LogIn } from "lucide-react"

export default function LoginPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh]">
      <div className="p-10 border rounded-2xl shadow-xl bg-white text-center max-w-md w-full">
        <div className="bg-blue-100 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
          <LogIn className="text-blue-600" size={32} />
        </div>
        <h1 className="text-2xl font-bold mb-4">管理者ログイン</h1>
        <p className="mb-8 text-gray-600">
          Googleアカウントでログインして、カレンダーの閲覧・編集権限をアプリに付与します。
        </p>
        <button
          onClick={() => signIn("google", { callbackUrl: "/admin" })}
          className="w-full bg-blue-600 text-white px-6 py-4 rounded-xl font-semibold hover:bg-blue-700 transition-all transform hover:scale-[1.02] active:scale-[0.98]"
        >
          Googleアカウントでログイン
        </button>
      </div>
    </div>
  )
}
