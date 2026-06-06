import { Playfair_Display, DM_Sans, DM_Mono } from "next/font/google";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import "./globals.css";
import NextTopLoader from 'nextjs-toploader';

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm-mono",
});

export const metadata = {
  title: "LearnStack — Learn Modern Technology",
  description: "Learn Technology the right way.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable} ${dmMono.variable} scroll-smooth`}>
      <body className="min-h-full flex flex-col font-body bg-bg text-ink overflow-x-hidden antialiased">
        <NextTopLoader 
          color="#e8390e"
          initialPosition={0.08}
          crawlSpeed={200}
          height={3}
          crawl={true}
          showSpinner={false}
          easing="ease"
          speed={200}
          shadow="0 0 10px #e8390e,0 0 5px #e8390e"
        />
        {children}
        <ToastContainer position="top-right" theme="dark" />
      </body>
    </html>
  );
}
