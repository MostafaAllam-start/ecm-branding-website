import "../../capture.css";
import PartnersPage from "@/components/partners/PartnersPage";
import { partnersMetadata } from "@/lib/metadata";

export const metadata = partnersMetadata("fr");

export default function Page() {
  return <PartnersPage lang="fr" />;
}
