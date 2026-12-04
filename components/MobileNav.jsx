"use client";

import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { CiMenuFries } from "react-icons/ci";
import { navLinks } from "@/lib/links";

const MobileNav = () => {
  const pathname = usePathname();
  return (
    <Sheet>
      <SheetTrigger
        className="flex justify-center items-center"
        aria-label="Open menu"
      >
        <CiMenuFries className="text-[32px] text-accent" />
      </SheetTrigger>
      <SheetContent className="flex flex-col" aria-describedby={undefined}>
        {/* logo */}
        <div className="mt-32 mb-40 text-center text-2xl">
          <SheetTitle className="sr-only">Navigation menu</SheetTitle>
          <SheetClose asChild>
            <Link href="/" className="text-4xl font-semibold">
              Sai<span className="text-accent">.</span>
            </Link>
          </SheetClose>
        </div>
        {/* nav */}
        <nav className="flex flex-col justify-center items-center gap-8">
          {navLinks.map((link) => {
            return (
              <SheetClose asChild key={link.path}>
                <Link
                  href={link.path}
                  className={`${
                    link.path === pathname
                      ? "text-accent border-b-2 border-accent"
                      : ""
                  } text-xl capitalize hover:text-accent transition-all`}
                >
                  {link.name}
                </Link>
              </SheetClose>
            );
          })}
        </nav>
      </SheetContent>
    </Sheet>
  );
};

export default MobileNav;
