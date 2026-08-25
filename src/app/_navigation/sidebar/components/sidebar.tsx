import { getAuth } from "@/features/auth/queries/get-auth";
import { getAuthOrRedirect } from "@/features/auth/queries/get-auth-or-redirect";
import { getOrganizationsByUser } from "@/features/organization/queries/get-organizations-by-user";
import { SidebarClient } from "./sidebar-client";

const SideBar = async () => {
  const auth = await getAuth();
  const organizations = await getOrganizationsByUser();
  const hasActive = organizations.some((organization) => {
    return organization.membershipByUser.isActive;
  });

  if (auth.user && auth.user.emailVerified && hasActive) {
    const auth2 = await getAuthOrRedirect();

    const isAdmin =
      auth2.activeOrganization?.membershipByUser.membershipRole === "ADMIN" ||
      auth2.activeOrganization?.membershipByUser.membershipRole === "HEADADMIN";

    return <SidebarClient isAdmin={isAdmin} />;
  }
};

export { SideBar };
