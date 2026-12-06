import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";

/**
 * Layout публичной части сайта (шапка + подвал).
 * Новые публичные страницы кладутся рядом: (site)/about/page.tsx → /about.
 * Разделы с другим оформлением (личный кабинет, админка) — в отдельных
 * группах, например (account)/ или (admin)/, со своим layout.
 */
export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <Header />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
    </>
  );
}
