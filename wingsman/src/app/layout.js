import { Inter, Montserrat } from "next/font/google";
import "./globals.css";

// 1. Konfigurasi Font (Optimasi LCP & Performance)
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const montserrat = Montserrat({ 
  subsets: ["latin"], 
  weight: ["400", "700", "900"],
  variable: "--font-montserrat" 
});

// 2. Metadata API (Kunci Utama SEO)
export const metadata = {
  title: {
    default: "Wingsman Singaraja | Authentic Chicken Wings",
    template: "%s | Wingsman Singaraja" // Jika ada sub-halaman, judulnya jadi "Menu | Wingsman Singaraja"
  },
  description: "Wingsman Singaraja menyajikan chicken wings autentik dengan berbagai saus pilihan. Pesan sekarang melalui website resmi kami!",
  keywords: ["Chicken Wings Singaraja", "Kuliner Bali", "Wingsman", "Ayam Goreng Enak", "Food Court Singaraja"],
  authors: [{ name: "Wingsman Team" }],
  creator: "Wingsman Singaraja",
  publisher: "Wingsman Singaraja",
  
  // OpenGraph (Untuk tampilan saat link dibagikan di WA/FB/IG)
  openGraph: {
    title: "Wingsman Singaraja - Rajanya Chicken Wings",
    description: "Nikmati chicken wings terbaik di Singaraja dengan saus rahasia. Cek menu kami sekarang!",
    url: "https://wingsman-singaraja.com", // Ganti dengan domain asli nanti
    siteName: "Wingsman Singaraja",
    images: [
      {
        url: "/og-image.jpg", // Pastikan file ini ada di folder public
        width: 1200,
        height: 630,
        alt: "Wingsman Chicken Wings",
      },
    ],
    locale: "id_ID",
    type: "website",
  },

  // Twitter Card
  twitter: {
    card: "summary_large_image",
    title: "Wingsman Singaraja",
    description: "Chicken wings autentik di Singaraja.",
    images: ["/og-image.jpg"],
  },

  // Icons
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className={`${inter.variable} ${montserrat.variable} font-sans bg-black antialiased`}>
        {/* Konten Utama Aplikasi */}
        {children}
      </body>
    </html>
  );
}