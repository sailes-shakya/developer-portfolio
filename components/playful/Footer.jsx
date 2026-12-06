import Link from "next/link";
import { siteConfig } from "@/lib/data/site";

export default function Footer() {
  return (
    <footer className="mx-auto flex max-w-[1240px] flex-wrap justify-between gap-6 px-5 pb-10 text-[15px] text-body-ink md:px-10">
      <span>
        © {new Date().getFullYear()} {siteConfig.name}, mobile app developer in {siteConfig.location}
      </span>
      <span className="flex gap-6">
        <a href={siteConfig.social.linkedin} target="_blank" rel="noopener noreferrer" className="text-ink">LinkedIn</a>
        <a href={siteConfig.social.github} target="_blank" rel="noopener noreferrer" className="text-ink">GitHub</a>
        <Link href="/blog" className="text-ink">Blog</Link>
      </span>
    </footer>
  );
}
