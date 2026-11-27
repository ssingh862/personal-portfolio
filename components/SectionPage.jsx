import SiteFooter from "./SiteFooter";
import SiteHeader from "./SiteHeader";

export default function SectionPage({ children }) {
  return (
    <>
      <SiteHeader />
      <main className="route-page">{children}</main>
      <SiteFooter />
    </>
  );
}
