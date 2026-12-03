import Link from "next/link";
import { Fragment } from "react";
import type { LinkItem, Rich, Title } from "@/lib/content/text";

/** Renders a Title: "{text} <accent>{after}". */
export function TitleText({ title, accentStyle }: { title: Title; accentStyle?: React.CSSProperties }) {
  const accent = title.accent && (
    <span className={accentStyle ? undefined : "text-primary italic"} style={accentStyle}>{title.accent}</span>
  );
  return (
    <>
      {title.text}
      {accent && (title.break ? <br /> : " ")}
      {accent}
      {title.after}
    </>
  );
}

/** One link from JSON content. External links open in a new tab. */
export function ContentLink({ link, className = "tech-link", style, children }: { link: LinkItem; className?: string; style?: React.CSSProperties; children?: React.ReactNode }) {
  const label = children ?? link.label;
  if (link.external) {
    return <a href={link.href} target="_blank" rel="noopener" className={className} style={style}>{label}</a>;
  }
  if (link.plain) {
    return <a href={link.href} className={className} style={style}>{label}</a>;
  }
  return <Link href={link.href} className={className} style={style}>{label}</Link>;
}

/** Prose with inline links. */
export function RichText({ value }: { value: Rich }) {
  if (typeof value === "string") return <>{value}</>;
  return (
    <>
      {value.map((part, i) => (
        <Fragment key={i}>{typeof part === "string" ? part : <ContentLink link={part} />}</Fragment>
      ))}
    </>
  );
}
