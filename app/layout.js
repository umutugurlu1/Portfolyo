import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "800"],
});

export const metadata = {
  title: "Umut Uğurlu | Portfolyo",
  description:
    "Umut Uğurlu - PC Programmer. Teknolojiye tutkulu, yenilikçi çözümler üretmeyi seven bir yazılımcı.",
  keywords: [
    "Umut Uğurlu",
    "Portfolyo",
    "PC Programmer",
    "Yazılım Geliştirici",
  ],
  authors: [{ name: "Umut Uğurlu" }],
  openGraph: {
    title: "Umut Uğurlu | Portfolyo",
    description:
      "PC Programmer - Teknolojiye tutkulu, yenilikçi çözümler üretmeyi seven bir yazılımcı.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="tr" data-theme="dark" suppressHydrationWarning>
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
        />
      </head>
      <body className={outfit.variable}>{children}</body>
    </html>
  );
}
