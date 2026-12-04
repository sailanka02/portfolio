"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

// Static-export-friendly redirect for retired URLs (e.g. /resume → /about).
export default function Redirect({ to }) {
  const router = useRouter();
  useEffect(() => {
    router.replace(to);
  }, [router, to]);

  return (
    <>
      <meta httpEquiv="refresh" content={`0;url=${to}`} />
      <link rel="canonical" href={to} />
      <p className="container pt-40 text-muted">
        This page has moved to <a className="text-accent underline" href={to}>{to}</a>.
      </p>
    </>
  );
}
