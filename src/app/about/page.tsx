import AboutSectionOne from "@/components/About/AboutSectionOne";
import AboutSectionTwo from "@/components/About/AboutSectionTwo";
import Breadcrumb from "@/components/Common/Breadcrumb";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Page | Summetra",
  description:
    "Summetra provides websites, web apps, mobile apps, UI/UX design, consultancy, and digital solutions for small businesses in Lebanon and abroad.",
};

const AboutPage = () => {
  return (
    <>
      <Breadcrumb
        pageName="About Summetra"
        left={
          <>
            <h3>Who we are</h3>
            <p>
              Summetra is a small, sharp team helping businesses turn ideas into
              working tech.
            </p>

            <h3>What we do</h3>
            <p>
              We design and build websites, web apps, mobile apps, and
              monitoring/ops dashboards that are fast, secure, and easy to use.
              We also handle UI/UX design, maintenance, and consultancy—so
              you’re covered from the first sketch to long-term support.
            </p>
          </>
        }
        right={
          <>
            <h3>Where we work</h3>
            <p>
              We’re based in Beirut, Lebanon, and we happily take on projects
              locally and abroad.
            </p>

            <h3>How we work</h3>
            <p>
              We listen, plan, and ship in small, clear steps. You get frequent
              demos, transparent timelines, and a partner who cares about your
              results—not just the code.
            </p>
          </>
        }
      />

      {/* keep your extra sections if you want */}
      <AboutSectionOne />
      <AboutSectionTwo />
    </>
  );
};

export default AboutPage;
