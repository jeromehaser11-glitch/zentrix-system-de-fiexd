import "./globals.css";
import Navbar from "../components/Navbar";

export const metadata = {
  title: "Zentrix System",
  description: "PC Ankauf, Verkauf, Zubehör & Reparaturen",
};

export default function RootLayout({ children }) {
  return (
    <html lang="de">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
