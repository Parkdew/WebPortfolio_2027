import { Suspense } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ScrollToTopButton } from "@/components/ScrollToTopButton";
import { WorksGridClient } from "@/components/WorksGridClient";

export const metadata = {
  title: "Works — PARK YISEL",
  description: "UI/UX, Exhibition, Project Archive of Park Yisel",
};

export default function WorksPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />
      <Suspense fallback={<div className="flex-1 bg-white" />}>
        <WorksGridClient />
      </Suspense>
      <ScrollToTopButton />
      <Footer />
    </div>
  );
}
