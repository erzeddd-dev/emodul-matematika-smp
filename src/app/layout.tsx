import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "E-Modul Matematika SMP | Persamaan Linear",
  description: "E-modul interaktif Matematika untuk siswa SMP — materi Persamaan Linear Satu Variabel",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className="antialiased">{children}</body>
    </html>
  );
}
