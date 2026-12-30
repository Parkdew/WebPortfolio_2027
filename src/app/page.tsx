import { Suspense } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PortfolioHomeClient } from "@/components/PortfolioHomeClient";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />
      <Suspense fallback={<div className="flex-1 bg-white" />}>
        <PortfolioHomeClient />
      </Suspense>
      <Footer />
    </div>
  );
}
