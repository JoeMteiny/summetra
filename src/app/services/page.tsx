import Breadcrumb from "@/components/Common/Breadcrumb";
import Services from "@/components/Services"; // the UI block

export const metadata = {
  title: "Services | Summetra",
  description: "What we deliver and how we work.",
};

export default function ServicesPage() {
  return (
    <>
      <Breadcrumb
        pageName="Services"
        description="Design, development, integrations, dashboards, cloud, and ongoing support."
      />
      <Services />
    </>
  );
}