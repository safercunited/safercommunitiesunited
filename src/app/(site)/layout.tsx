import { SiteShell } from "@/components/layout/site-shell";

// Public website: the header, footer and page transition wrap every visitor page.
export default function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <SiteShell>{children}</SiteShell>;
}
