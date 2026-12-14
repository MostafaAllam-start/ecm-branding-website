import type { Viewport } from "next";
import RootDocument from "@/components/RootDocument";
import NotFoundPage, { notFoundMetadata } from "@/components/NotFoundPage";
import "./styles.css";
import "./ecmplus-logo.css";
import "./fonts.css";

// Every missing address, in every language: the site has one root layout per language, so
// the not-found page brings its own document (experimental.globalNotFound in next.config).
export const metadata = notFoundMetadata("en");
export const viewport: Viewport = { themeColor: "#F4F2EE", colorScheme: "light" };

export default function GlobalNotFound() {
  return (
    <RootDocument lang="en">
      <NotFoundPage lang="en" pickLanguage />
    </RootDocument>
  );
}
