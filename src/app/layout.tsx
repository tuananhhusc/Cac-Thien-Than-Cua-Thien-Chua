import type { Metadata } from "next";
import { Cormorant_Garamond, Lora } from "next/font/google";
import "./globals.css";

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin", "latin-ext", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin", "latin-ext", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Các Thiên Thần Của Thiên Chúa - Bản Thể, Phẩm Trật, Sứ Mạng Và Ảnh Hưởng Trong Đời Sống Đức Tin",
  description:
    "Nghiên cứu thần học chuyên sâu về các thiên thần trong giáo lý Công giáo: bản thể học, phẩm trật thiên thần, vai trò của các Tổng Lãnh Thiên Thần Micae, Gabriel, Raphael, thiên thần bản mệnh, và sự hiện diện trong phụng vụ Giáo Hội.",
  keywords: [
    "thần học thiên thần",
    "thiên thần Công giáo",
    "phẩm trật thiên thần",
    "Tổng Lãnh Thiên Thần",
    "Micae",
    "Gabriel",
    "Raphael",
    "thiên thần bản mệnh",
    "thần học Công giáo",
  ],
  openGraph: {
    title: "Các Thiên Thần Của Thiên Chúa",
    description:
      "Nghiên cứu thần học chuyên sâu về bản thể, phẩm trật, sứ mạng và ảnh hưởng của các thiên thần trong đời sống đức tin Công giáo.",
    type: "article",
    locale: "vi_VN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className="scroll-smooth">
      <body
        className={`${cormorantGaramond.variable} ${lora.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
