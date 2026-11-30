import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Задачи на каждый день",
  description: "Небольшой список задач с сохранением в браузере",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
