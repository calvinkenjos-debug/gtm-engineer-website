import type { Metadata } from "next";
import { HomeSections } from "@/components/HomeSections";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return <HomeSections />;
}
