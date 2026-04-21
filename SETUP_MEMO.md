# 初心者向けセットアップ・トラブルシューティング

## ① 今やること
1. `npm install` を実行。
2. Google Cloud Console で OAuth クライアント ID を取得。
3. `.env` ファイルを完成させる。

## ② 次にやること
1. `npx prisma db push` で SQLite データベースを作成。
2. `npm run dev` で起動。
3. `http://localhost:3000/admin/login` にアクセスして自分のアカウントでログイン。

## ③ 詰まりやすいポイント
- **リダイレクトURL**: `http://localhost:3000/api/auth/callback/google` が完全一致している必要があります。
- **Googleのテストユーザー**: OAuth 同意画面が「テスト」状態の場合、自分のメールアドレスをテストユーザーとして登録しないとログインできません。

## ④ エラー対処
- **Invalid Client**: Client ID / Secret が正しくコピペできているか確認。
- **NextAuth Error**: `NEXTAUTH_URL` が `http://localhost:3000` になっているか確認。

## ⑤ Geminiに次に聞くべきこと
- 「カレンダーの予定を削除する API を実装したいので `app/api/calendar/[id]/route.ts` を作って」
- 「予定を追加するモーダルフォームを作りたい」
- 「特定の期間の予定だけを表示するようにフィルターを追加したい」
