import Link from "next/link";
import { nav, site } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Logo } from "@/components/ui/Logo";

const item = "inline-block whitespace-nowrap py-1 underline-offset-[0.25em] hover:underline";

export function SiteFooter() {
  return (
    <footer id="site-footer" className="bg-plate text-ui">
      <Container className="grid gap-x-8 gap-y-8 py-10 md:grid-cols-12 md:py-12">
        <div className="md:col-span-4">
          <Logo className="h-[1.375rem] w-auto" />
          <p className="text-slate mt-4 max-w-[19rem]">
            An independent AI robotics research laboratory.
          </p>
        </div>

        <nav aria-label="Footer" className="md:col-span-4">
          <ul className="columns-2 gap-8">
            {nav.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={item}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <ul className="md:col-span-4">
          <li>
            <a href={`mailto:${site.email}`} className={item}>
              {site.email}
            </a>
          </li>
          <li>
            <ExternalLink href={site.links.github} className={item}>
              GitHub
            </ExternalLink>
          </li>
          <li>
            <ExternalLink href={site.links.huggingface} className={item}>
              Hugging Face
            </ExternalLink>
          </li>
        </ul>

        <p className="text-slate md:col-span-12">
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}
