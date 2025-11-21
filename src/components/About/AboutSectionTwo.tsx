import Image from "next/image";

const AboutSectionTwo = () => {
  return (
    <section className="pt-16 pb-4 md:py-20 lg:py-28">
      <div className="container">
        <div className="-mx-4 flex flex-wrap items-center">
          {/* Copy (top on mobile) */}
          <div className="w-full px-4 lg:w-1/2 order-1 lg:order-2">
            <div className="max-w-[470px]">
              <div className="mb-9">
                <h3 className="mb-4 text-xl font-bold text-black dark:text-white sm:text-2xl lg:text-xl xl:text-2xl">
                  Smart & scalable solutions
                </h3>
                <p className="text-base font-medium leading-relaxed text-body-color sm:text-lg sm:leading-relaxed">
                  We design websites, apps, and digital platforms that grow with your business.
                  Every solution is flexible, secure, and future-ready—built to support your success
                  today and tomorrow.
                </p>
              </div>

              <div className="mb-9">
                <h3 className="mb-4 text-xl font-bold text-black dark:text-white sm:text-2xl lg:text-xl xl:text-2xl">
                  Guidance & long-term support
                </h3>
                <p className="text-base font-medium leading-relaxed text-body-color sm:text-lg sm:leading-relaxed">
                  At Summetra, we’re more than developers—we’re your digital partner.
                  From clear advice and consultancy to ongoing maintenance and fast support,
                  we make sure your digital journey stays smooth and sustainable.
                </p>
              </div>

              <div className="mb-1">
                <h3 className="mb-4 text-xl font-bold text-black dark:text-white sm:text-2xl lg:text-xl xl:text-2xl">
                  Innovation at the core
                </h3>
                <p className="text-base font-medium leading-relaxed text-body-color sm:text-lg sm:leading-relaxed">
                  We combine creative design thinking with modern technology to deliver
                  experiences that stand out. With UI/UX at the center, we make sure every
                  interaction feels simple, engaging, and impactful.
                </p>
              </div>
            </div>
          </div>

          {/* Illustration (bottom on mobile) */}
          <div className="w-full px-4 lg:w-1/2 order-2 lg:order-1">
            <div
              // 👉 More top space (mt-12) and less bottom (mb-2) on mobile
              // md+ goes back to the old spacing so desktop is unchanged
              className="relative mx-auto mt-12 mb-2 aspect-25/24 max-w-[500px] text-center md:mt-0 md:mb-12 lg:m-0"
              data-wow-delay=".15s"
            >
              <Image
                src="/images/about/about-image-2.svg"
                alt="Summetra creative illustration"
                fill
                className="drop-shadow-three dark:hidden dark:drop-shadow-none"
                priority
              />
              <Image
                src="/images/about/about-image-2-dark.png"
                alt="Summetra creative illustration (dark)"
                fill
                className="hidden drop-shadow-three dark:block dark:drop-shadow-none"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSectionTwo;
