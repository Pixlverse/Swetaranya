import type { Metadata } from "next";
import { LifestyleCheck } from "@/components/lifestyle/LifestyleCheck";

export const metadata: Metadata = {
  title: "Lifestyle Check",
  description:
    "A quick 10-question check or the full 25-question check, across five areas of daily life. A starting point for reflection, not a diagnosis.",
};

export default function LifestyleCheckPage() {
  return <LifestyleCheck />;
}
