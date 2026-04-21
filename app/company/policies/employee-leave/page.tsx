import type { Metadata } from "next";
import { EmployeeLeavePolicyClient } from "./EmployeeLeavePolicyClient";

export const metadata: Metadata = {
  title: "Employee Leave Policy | SwasthiQ",
  description:
    "Comprehensive employee leave policy for Kaagazy Technologies Pvt Ltd, covering leave types, entitlements, holidays, and approval processes.",
  alternates: {
    canonical: "https://www.swasthiq.in/company/policies/employee-leave",
    languages: {
      "en-IN": "https://www.swasthiq.in/company/policies/employee-leave",
      "x-default": "https://www.swasthiq.in/company/policies/employee-leave",
    },
  },
  openGraph: {
    title: "Employee Leave Policy | SwasthiQ",
    description: "Comprehensive employee leave policy for Kaagazy Technologies Pvt Ltd.",
    url: "https://www.swasthiq.in/company/policies/employee-leave",
  },
  other: {
    "script:ld+json": JSON.stringify({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.swasthiq.in" },
        { "@type": "ListItem", position: 2, name: "Company", item: "https://www.swasthiq.in/about" },
        { "@type": "ListItem", position: 3, name: "Employee Leave Policy", item: "https://www.swasthiq.in/company/policies/employee-leave" },
      ],
    }),
  },
};

export default function EmployeeLeavePolicyPage() {
  return <EmployeeLeavePolicyClient />;
}
