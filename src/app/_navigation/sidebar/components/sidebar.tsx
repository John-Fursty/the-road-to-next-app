import { getAuthOrRedirect } from "@/features/auth/queries/get-auth-or-redirect";
import { SidebarClient } from "./sidebar-client";
import { useNavItems } from "../constants";

const SideBar = async () => {
  const auth = await getAuthOrRedirect();

  const isAdmin =
    auth.activeOrganization?.membershipByUser.membershipRole == "ADMIN";

  return <SidebarClient isAdmin={isAdmin} />;
};

export { SideBar };
