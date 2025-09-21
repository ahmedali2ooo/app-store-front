import { auth } from "@/auth";
import Header from "@/components/Header";
import api from "@/lib/api";
import { redirect } from "next/navigation";

const Layout = async ({ children }) => {
  const session = await auth();
  if (!session) redirect("/sign-in");

  const response = await api.get("/admin/maintenance");

  if (response.data.isMaintenance) redirect("/maintenance");

  return (
    <main className="root-container">
      <div className="mx-auto max-w-7xl">
        <Header session={session} />
        <div className="mt-20 pb-20">{children}</div>
      </div>
    </main>
  );
};

export default Layout;
