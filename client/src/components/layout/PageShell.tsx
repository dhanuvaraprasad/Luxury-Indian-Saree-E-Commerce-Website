import { Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { CartDrawer } from "./CartDrawer";
import { SearchModal } from "./SearchModal";
import { useLenis } from "@/hooks/useLenis";
import { CatalogProvider } from "@/data/CatalogProvider";
import { useCommerceSync } from "@/hooks/useCommerceSync";

export function PageShell() {
  const { pathname } = useLocation();
  const reducedMotion = useReducedMotion();
  useLenis();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return (
    <CatalogProvider>
      <CommerceSync />
      <div className="min-h-screen bg-ivory">
        <Navbar />
        <motion.main
          key={pathname}
          initial={reducedMotion ? false : { opacity: 0, y: 9 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.45, ease: "easeOut" }}
        >
          <Outlet />
        </motion.main>
        <Footer />
        <CartDrawer />
        <SearchModal />
      </div>
    </CatalogProvider>
  );
}

function CommerceSync() {
  useCommerceSync();
  return null;
}
