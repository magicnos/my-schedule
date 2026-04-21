# Google Calendar Scheduler

Next.js (App Router) と Google Calendar API を連携させたスケジュール管理アプリです。

## セットアップ手順

1. **ライブラリのインストール**
   ```bash
   npm install
   ```

2. **Google Cloud Console 設定**
   - [Google Cloud Console](https://console.cloud.google.com/) でプロジェクトを作成
   - 「Google Calendar API」を有効化
   - OAuth 同意画面を設定 (External / Test)
   - 認証情報から「OAuth 2.0 クライアント ID」を作成
     - アプリケーションの種類: ウェブ アプリケーション
     - 承認済みのリダイレクト URI: `http://localhost:3000/api/auth/callback/google`

3. **環境変数の設定**
   `.env.example` をコピーして `.env` を作成し、取得した ID と Secret を入力します。
   `NEXTAUTH_SECRET` は `openssl rand -base64 32` などで生成した文字列を入れてください。

4. **データベース初期化**
   ```bash
   npx prisma db push
   ```

5. **開発サーバー起動**
   ```bash
   npm run dev
   ```

## 使い方
- `/admin/login` からGoogleログインすると、自身のカレンダーが連携されます。
- トップページでは連携された管理者の予定が表示されます。
