import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SeniorCare RO | Îngrijire la domiciliu pentru seniori",
  description: "Găsește îngrijitori verificați pentru părinții sau bunicii tăi. Platformă practică pentru cererea mare de îngrijire la domiciliu în România.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ro">
      <body>{children}</body>
    </html>
  );
}