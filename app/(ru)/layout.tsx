import "@fontsource-variable/geologica/full.css";
import "../globals.css";
import { ru } from "@/lib/content";
import { buildMetadata } from "@/lib/meta";

export { viewport } from "@/lib/meta";
export const metadata = buildMetadata(ru);

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
