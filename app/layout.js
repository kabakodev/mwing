import { Poppins } from "next/font/google";
import 'bootstrap/dist/css/bootstrap.min.css';
import "./globals.css";
import Providers from "./Provider";
const poppins = Poppins({
  variable: "--font-poppins",
  weight: ["200", "300", "400", "500", "700", "800"],
  subsets: ["latin"],
});


export const metadata = {
  title: "Project",
  description: "azerty",
};


export default function RootLayout({ children }) {

  return (
    <html lang="fr">
      <body className={`${poppins.variable}`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
