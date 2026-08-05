import Navbar from "./Navbar";
import Footer from "./Footer";

export default function MainLayout({ children, noPadding=false }) {
  return (
    <>
      <Navbar />
      <main className={noPadding ? "":"pt-20"}>{children}</main>
      <Footer />
    </>
  );
}