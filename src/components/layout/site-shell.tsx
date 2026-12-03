import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { PageTransition } from "@/components/layout/page-transition";
import { NotAvailableProvider } from "@/components/layout/not-available";
import { a11y } from "@/content/site";

// The shared public frame (header, main, footer). Used by the (site) layout and by the 404 page,
// which renders under the root layout and would otherwise lose the header and footer.
export function SiteShell({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <NotAvailableProvider>
      <a href="#main-content" className="skip-link">{a11y.skipLink}</a>
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className="flex-1 outline-none"><PageTransition>{children}</PageTransition></main>
      <SiteFooter />
    </NotAvailableProvider>
  );
}
