"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks } from "@/data/site";

const order = navLinks.map((link) => link.path);

// next/link that tags the navigation with a direction (based on the nav
// order) so the page view transition slides the right way.
export default function TransitionLink({ href, ...props }) {
  const pathname = usePathname();
  const from = order.indexOf("/" + (pathname.split("/")[1] ?? ""));
  const to = order.indexOf(href);

  let types = ["page"];
  if (from !== -1 && to !== -1 && from !== to) {
    types = [to > from ? "nav-forward" : "nav-back"];
  }

  return <Link href={href} transitionTypes={types} {...props} />;
}
