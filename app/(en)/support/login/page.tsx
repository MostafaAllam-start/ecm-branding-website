import LoginPage from "@/components/LoginPage";

export const metadata = { title: { absolute: "Sign in — ECM Plus" }, robots: { index: false } };

export default function Page() {
  return <LoginPage lang="en" kind="customer" />;
}
