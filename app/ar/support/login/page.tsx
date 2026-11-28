import LoginPage from "@/components/LoginPage";

export const metadata = { title: { absolute: "تسجيل الدخول — ECM Plus" }, robots: { index: false } };

export default function Page() {
  return <LoginPage lang="ar" kind="customer" />;
}
