import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <Container className="pt-10 pb-24 md:pt-16 md:pb-40">
      <h1 className="text-title font-semibold">This page does not exist</h1>
      <div className="prose mt-5">
        <p>The page you are looking for may have moved or never been published.</p>
        <p>
          <Link href="/">Return to the home page</Link>
        </p>
      </div>
    </Container>
  );
}
