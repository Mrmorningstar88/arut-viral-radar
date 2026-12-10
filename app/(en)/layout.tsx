import "@fontsource-variable/geologica/full.css";
import "../globals.css";
import { en } from "@/lib/content";
import { buildMetadata } from "@/lib/meta";

export { viewport } from "@/lib/meta";
export const metadata = buildMetadata(en);

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
