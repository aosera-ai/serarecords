import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Sera Records — Independent Music Studio", template: "%s | Sera Records" },
  description: "An independent music studio for recording, production, mixing, mastering and release.",
  applicationName: "Sera Records",
  openGraph: {
    title: "Sera Records — Independent Music Studio",
    description: "Recording, production and release for independent artists.",
    type: "website",
    siteName: "Sera Records",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
