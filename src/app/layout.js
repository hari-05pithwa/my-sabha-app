import { Geist, Geist_Mono } from "next/font/google";
import { Toaster } from "sonner"; // Import the Toaster component
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Sabha App",
  description: "Digital Sabha Directory & Attendance System",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        
        {/* This is crucial for success alerts to show up */}
        <Toaster 
          position="bottom-right" 
          richColors 
          expand={false}
          closeButton
        />
      </body>
    </html>
  );
}