import Careers from "./Careers";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Careers - Constrally",
  description: "Constrally - modern construction solutions and services",
  openGraph: {
    title: "Careers - Constrally",
    description:
      "Explore career opportunities at Constrally and build your future with us.",
    url: "https://constrally.com/careers",
    siteName: "Constrally",
    images: [
      {
        url: "/careers.png",
        width: 800,
        height: 600,
      },
    ],
  },
};

export default function page() {
  return <Careers />;
}
