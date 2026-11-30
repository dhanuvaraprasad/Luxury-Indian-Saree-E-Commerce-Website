import { lazy, Suspense } from "react";
import { BrowserRouter, Navigate, Outlet, Route, Routes } from "react-router-dom";
import { PageShell } from "@/components/layout/PageShell";

const HomePage = lazy(() => import("@/pages/HomePage").then((page) => ({ default: page.HomePage })));
const ShopPage = lazy(() => import("@/pages/ShopPage").then((page) => ({ default: page.ShopPage })));
const ProductPage = lazy(() => import("@/pages/ProductPage").then((page) => ({ default: page.ProductPage })));
const CollectionsPage = lazy(() => import("@/pages/CollectionsPage").then((page) => ({ default: page.CollectionsPage })));
const BridalPage = lazy(() => import("@/pages/CollectionsPage").then((page) => ({ default: page.BridalPage })));
const StoryPage = lazy(() => import("@/pages/StoryPage").then((page) => ({ default: page.StoryPage })));
const SupportPage = lazy(() => import("@/pages/StoryPage").then((page) => ({ default: page.StaticPage })));
const LoginPage = lazy(() => import("@/pages/AuthPages").then((page) => ({ default: page.LoginPage })));
const RegisterPage = lazy(() => import("@/pages/AuthPages").then((page) => ({ default: page.RegisterPage })));
const AccountPage = lazy(() => import("@/pages/AccountPages").then((page) => ({ default: page.AccountPage })));
const WishlistPage = lazy(() => import("@/pages/AccountPages").then((page) => ({ default: page.WishlistPage })));
const CheckoutPage = lazy(() => import("@/pages/AccountPages").then((page) => ({ default: page.CheckoutPage })));
const AdminPage = lazy(() => import("@/pages/AdminPage").then((page) => ({ default: page.AdminPage })));

function RouteFallback() {
  return <div className="grid min-h-[60vh] place-items-center px-6 pt-32 text-center"><p className="label text-gold">VASARA · opening the atelier</p></div>;
}

function SuspendedRoutes() {
  return <Suspense fallback={<RouteFallback />}><Outlet /></Suspense>;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PageShell />}>
          <Route element={<SuspendedRoutes />}>
            <Route index element={<HomePage />} />
            <Route path="sarees" element={<ShopPage />} />
            <Route path="sarees/:slug" element={<ProductPage />} />
            <Route path="collections" element={<CollectionsPage />} />
            <Route path="collections/:slug" element={<CollectionsPage />} />
            <Route path="bridal" element={<BridalPage />} />
            <Route path="our-story" element={<StoryPage />} />
            <Route path="wishlist" element={<WishlistPage />} />
            <Route path="checkout" element={<CheckoutPage />} />
            <Route path="login" element={<LoginPage />} />
            <Route path="register" element={<RegisterPage />} />
            <Route path="account" element={<AccountPage />} />
            <Route path="admin" element={<AdminPage />} />
            <Route path="support" element={<SupportPage title="Customer support" body="Write to atelier@vasara.in or call +91 80 4000 1800. The salon answers between 11am and 7pm IST." />} />
            <Route path="shipping" element={<SupportPage title="Shipping and returns" body="Complimentary shipping above ₹5,000. Made-to-order drapes ship in 10–21 days. Returns are accepted unused within 7 days, except custom bridal commissions." />} />
            <Route path="privacy" element={<SupportPage title="Privacy policy" body="VASARA stores only what is needed to complete an order: name, delivery address, and contact. Payment details never rest on our servers." />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
