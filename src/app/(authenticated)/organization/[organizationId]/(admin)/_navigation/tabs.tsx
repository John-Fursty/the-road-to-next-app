"use client";

import { Breadcrumbs } from "@/components/breadcrumbs";
import {
  credentialsPath,
  invitationPath,
  membershipsPath,
  organizationsPath,
} from "@/paths";
import { useParams, usePathname } from "next/navigation";

type OrganizationBreadcrumbsProps = {
  firstTitle: string;
  secondTitle: string;
  thirdTitle: string;
  organizationTitle: string;
};

const OrganizationBreadcrumbs = ({
  firstTitle,
  secondTitle,
  thirdTitle,
  organizationTitle,
}: OrganizationBreadcrumbsProps) => {
  const params = useParams<{ organizationId: string }>();
  const pathName = usePathname();

  const title = {
    memberships: firstTitle,
    invitations: secondTitle,
    credentials: thirdTitle,
  };

  const lastSegment = pathName.split("/").at(-1) as keyof typeof title;
  const currentTitle = title[lastSegment] || firstTitle;

  return (
    <Breadcrumbs
      breadcrumbs={[
        { title: organizationTitle, href: organizationsPath() },
        {
          title: currentTitle,
          dropdown: [
            {
              title: firstTitle,
              href: membershipsPath(params.organizationId),
            },
            {
              title: secondTitle,
              href: invitationPath(params.organizationId),
            },
            {
              title: thirdTitle,
              href: credentialsPath(params.organizationId),
            },
          ],
        },
      ]}
    />
  );
};

export { OrganizationBreadcrumbs };
