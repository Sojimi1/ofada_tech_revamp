import "./globals.css";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import ScrollToTop from "./Components/ScrollToTop";

export const metadata = {
  title: {
    default: "Ofada Technical School Ltd. | Skill Up For Income",
    template: "%s | Ofada Technical School Ltd.",
  },
  description:
    "Practical, technical and vocational education in Ofada, Ogun State, Nigeria. Preparing young people for employment, entrepreneurship and a better tomorrow.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-white text-slate-900 antialiased">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
        <ScrollToTop />
      </body>
    </html>
  );
}
