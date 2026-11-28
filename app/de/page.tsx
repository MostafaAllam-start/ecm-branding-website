import HomePage from "@/components/home/HomePage";
import { homeMetadata } from "@/lib/metadata";

export const metadata = homeMetadata("de");

export default function Page() {
  return <HomePage lang="de" />;
}
