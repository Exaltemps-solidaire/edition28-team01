import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Phénix",
  description: "Le site de l'association Phénix — sport et loisirs adaptés dans le Pays d'Aix",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
