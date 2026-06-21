import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '经典电影',
  description: '经典电影浏览网站',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen bg-gray-50">{children}</body>
    </html>
  )
}
