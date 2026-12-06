import HomePage from "@/components/playful/HomePage";
import { buildHomeStructuredData } from "@/lib/seo";

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildHomeStructuredData()) }}
      />
      <HomePage />
    </>
  );
}
