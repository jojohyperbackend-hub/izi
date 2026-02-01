"use client";

import { useState, useEffect } from "react";
import Header from "./header";
import Footer from "./footer";
import Loading from "./loading";

export default function ClientLayout({ children }) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Boot animation 3.5 detik
    const timer = setTimeout(() => setLoading(false), 3500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Loading />;

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <Header />

      {/* Main content */}
      <main className="flex-1 pt-20 px-6">{children}</main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
