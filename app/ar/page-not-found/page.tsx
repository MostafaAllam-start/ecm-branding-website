import NotFoundPage, { notFoundMetadata } from "@/components/NotFoundPage";

// Where the site-wide 404 page sends missing /ar/ addresses.
export const metadata = notFoundMetadata("ar");

export default function Page() {
  return <NotFoundPage lang="ar" />;
}
