import "../styles/globals.css";
import ClientLayout from "../components/ClientLayout";

export const metadata = {
  title: "izi Portfolio",
  description: "Portfolio ala GUI Arch Linux + Hyperland vibes",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-[#0B0F16] text-white font-mono">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
