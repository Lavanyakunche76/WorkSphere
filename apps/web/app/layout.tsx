import "./globals.css";
import type { Metadata } from "next";
export const metadata: Metadata = { title:"WorkSphere | Project workspace", description:"Multi-tenant project management and workflow automation" };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}</body></html>; }
