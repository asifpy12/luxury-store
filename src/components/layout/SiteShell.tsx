"use client";

import type { ReactNode } from "react";
import SmoothScroll from "./SmoothScroll";
import Preloader from "./Preloader";
import Navigation from "./Navigation";
import Footer from "./Footer";
import CartSheet from "@/components/modules/CartSheet";
import SearchOverlay from "@/components/modules/SearchOverlay";
import QuickViewDrawer from "@/components/modules/QuickViewDrawer";

/**
 * The root structural layout wrapper. Every boutique subpage is wrapped in
 * this master architecture to preserve persistent navigation, cart and
 * search context across routes.
 */
export default function SiteShell({ children }: { children: ReactNode }) {
  return (
    <SmoothScroll>
      <Preloader />
      <Navigation />
      <main className="min-h-screen">{children}</main>
      <Footer />
      <CartSheet />
      <SearchOverlay />
      <QuickViewDrawer />
    </SmoothScroll>
  );
}
