import "./globals.css";
import "react-toastify/dist/ReactToastify.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata = {
  title: "Spring School — Spring Montessori School",
  description:
    "Spring Montessori School — a nurturing, values-driven education from Creche to Secondary. Discover our programmes, facilities and admissions process.",
  icons: { icon: "/favicon.ico?v=4", apple: "/apple-touch-icon.png" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
