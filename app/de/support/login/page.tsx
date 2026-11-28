import LoginPage from "@/components/LoginPage";

export const metadata = { title: { absolute: "Anmelden — ECM Plus" }, robots: { index: false } };

export default function Page() {
  return <LoginPage lang="de" kind="customer" />;
}
