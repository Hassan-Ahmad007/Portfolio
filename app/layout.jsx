import "./globals.css";
export const metadata = { title: "Hassan Ahmad Dar, AI/ML and full stack developer", description: "Projects, experience and achievements of Hassan Ahmad Dar." };
export default function Layout({ children }) {
  return (
    <html lang="en">
      <head><link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,700&family=Source+Sans+3:wght@400;600&display=swap" rel="stylesheet" /></head>
      <body>{children}</body>
    </html>
  );
}
