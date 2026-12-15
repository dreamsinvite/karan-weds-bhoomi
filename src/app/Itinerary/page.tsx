import type { Metadata } from "next";
import ItineraryMain from "@/components/ItineraryMain";

export const metadata: Metadata = {
  title: "Karan & Bhoomi - Itinerary | #BKomeOne∞",
  description: "Wedding Itinerary of Karan Sundrani & Bhoomi Rokhana at Discover Resorts, Karjat.",
  openGraph: {
    title: "Karan & Bhoomi - Itinerary | #BKomeOne∞",
    description: "Wedding Itinerary of Karan Sundrani & Bhoomi Rokhana at Discover Resorts, Karjat.",
    url: "https://www.karanwedsbhoomi.in/Itinerary",
    siteName: "Karan & Bhoomi Wedding Invitation",
    images: [
      {
        url: "https://media.dreamsinvite.com/client/templates/wedding/karan-weds-bhoomi/karan-itenairy-og.webp",
        width: 1200,
        height: 630,
        alt: "Karan & Bhoomi Wedding Itinerary",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Karan & Bhoomi - Itinerary | #BKomeOne∞",
    description: "Wedding Itinerary of Karan Sundrani & Bhoomi Rokhana at Discover Resorts, Karjat.",
    images: ["https://media.dreamsinvite.com/client/templates/wedding/karan-weds-bhoomi/karan-itenairy-og.webp"],
  },
};

export default function ItineraryPage() {
  return <ItineraryMain />;
}
