import NotFoundPage, { notFoundMetadata } from "@/components/NotFoundPage";

// Where the site-wide 404 page sends missing /fr/ addresses.
export const metadata = notFoundMetadata("fr");

export default function Page() {
  return <NotFoundPage lang="fr" />;
}
