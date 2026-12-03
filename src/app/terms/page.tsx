import { LegalPage, type LegalCopy } from "@/components/Legal";
import { pageMetadata } from "@/lib/metadata";
import copy from "@/content/pages/terms.json";

export const metadata = pageMetadata(copy.meta);

export default function Terms() {
  return <LegalPage copy={copy as unknown as LegalCopy} />;
}
