import Link from "next/link";
import { SOURCE_ID } from "@/lib/data";

/** Superscript citation linking to the numbered source on /sources. */
export default function Cite({ refs }: { refs?: number[] }) {
  if (!refs?.length) return null;
  return (
    <Link className="cite" href={`/sources/#${SOURCE_ID[refs[0]] ?? ""}`} aria-label={`Sources ${refs.join(", ")}`}>
      [{refs.join(",")}]
    </Link>
  );
}
