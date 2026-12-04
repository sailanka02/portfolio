import { ViewTransition } from "react";
import { cn } from "@/lib/utils";
import Footer from "./Footer";

const animations = {
  "nav-forward": "nav-forward",
  "nav-back": "nav-back",
  page: "page",
  default: "page",
};

// Wraps every page so route changes animate with the View Transitions API.
export default function PageShell({ children, className, padTop = true, showFooterCta = false }) {
  return (
    <ViewTransition enter={animations} exit={animations} default="none">
      <div className="flex min-h-svh flex-col">
        <main className={cn("flex-1", padTop && "pt-28 xl:pt-36", className)}>
          {children}
        </main>
        <Footer showCta={showFooterCta} />
      </div>
    </ViewTransition>
  );
}
