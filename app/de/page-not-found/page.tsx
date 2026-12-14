import NotFoundPage, { notFoundMetadata } from "@/components/NotFoundPage";

// Where the site-wide 404 page sends missing /de/ addresses.
export const metadata = notFoundMetadata("de");

export default function Page() {
  return <NotFoundPage lang="de" />;
}
