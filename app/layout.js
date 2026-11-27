import "./globals.css";

export const metadata = {
  title: "Sandeep Singh | Full Stack Developer",
  description:
    "Sandeep Singh is a full stack developer building thoughtful web experiences, commerce platforms, and AI powered products.",
  icons: { icon: "/sandeep.png" },
  openGraph: {
    title: "Sandeep Singh | Full Stack Developer",
    description: "Building useful digital products, from first sketch to launch.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
