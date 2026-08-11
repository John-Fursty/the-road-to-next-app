import { getAuthOrRedirect } from "@/features/auth/queries/get-auth-or-redirect";
import { SidebarClient } from "./sidebar-client";
import { getAuth } from "@/features/auth/queries/get-auth";

const SideBar = async () => {
  const auth = await getAuth();

  if (auth.user) {
    const auth2 = await getAuthOrRedirect();

    const isAdmin =
      auth2.activeOrganization?.membershipByUser.membershipRole == "ADMIN";

    return <SidebarClient isAdmin={isAdmin} />;
  }
};

export { SideBar };
