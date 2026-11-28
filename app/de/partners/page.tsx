import "../../capture.css";
import PartnersPage from "@/components/partners/PartnersPage";
import { partnersMetadata } from "@/lib/metadata";

export const metadata = partnersMetadata("de");

export default function Page() {
  return <PartnersPage lang="de" />;
}
