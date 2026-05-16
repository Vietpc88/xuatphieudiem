import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Xuất Phiếu Điểm - Tool TH VIET",
  description: "Phần mềm xuất phiếu điểm từ file Excel chuyên nghiệp",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}

