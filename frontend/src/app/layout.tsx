import type { Metadata } from "next";

import "./global.scss";

import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import Providers from "./providers/providers";

export const metadata: Metadata = {
  title: {
    default: "THE SOURCE",
    template: "%s | THE SOURCE",
  },
  description: "Discover the art and science of personal perfumery.",
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <div className="app-layout">
            <Header />

            <div className="app-content">{children}</div>

            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}
