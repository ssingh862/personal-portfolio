import AboutSection from "../../components/AboutSection";
import SectionPage from "../../components/SectionPage";
import ServicesSection from "../../components/ServicesSection";

export const metadata = { title: "About | Sandeep Singh" };

export default function AboutPage() {
  return <SectionPage><AboutSection /><ServicesSection /></SectionPage>;
}
