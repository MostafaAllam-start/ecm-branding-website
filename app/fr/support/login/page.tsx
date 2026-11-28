import LoginPage from "@/components/LoginPage";

export const metadata = { title: { absolute: "Connexion — ECM Plus" }, robots: { index: false } };

export default function Page() {
  return <LoginPage lang="fr" kind="customer" />;
}
