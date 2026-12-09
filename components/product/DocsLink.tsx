"use client";

import Link from "next/link";
import type { ComponentProps } from "react";

/** Sidebar link between guides: remembers that the reader is already inside the docs, so the next guide opens at the article, not the page top. */
export default function DocsLink(props: ComponentProps<typeof Link>) {
  return (
    <Link
      {...props}
      scroll={false}
      onClick={(e) => {
        try { sessionStorage.setItem("dc-keep", String(Math.round(window.scrollY))); } catch {}
        props.onClick?.(e);
      }}
    />
  );
}
