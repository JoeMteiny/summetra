import Link from "next/link";
import React from "react";

type BreadcrumbProps = {
  pageName: string;
  description?: string;
  left?: React.ReactNode;
  right?: React.ReactNode;
};

const Breadcrumb = ({ pageName, description, left, right }: BreadcrumbProps) => {
  return (
    <section className="relative z-10 overflow-hidden pt-24 lg:pt-32">
      <div className="container">
        <div className="mx-auto w-full max-w-6xl px-4">
          {/* trail */}
          <nav aria-label="Breadcrumb" className="mb-3">
            <ol className="flex items-center gap-2 text-sm text-body-color">
              <li>
                <Link href="/" className="hover:text-primary">
                  Home
                </Link>
              </li>
              <li aria-hidden className="text-body-color/60">›</li>
              <li className="text-primary">{pageName}</li>
            </ol>
          </nav>

          {/* title */}
          <h1 className="mb-0 text-3xl font-extrabold text-white sm:text-4xl">
            {pageName}
          </h1>

          {/* description (optional) */}
          {description && (
            <p className="mb-8 max-w-2xl text-base text-body-color">
              {description}
            </p>
          )}

          {/* two-column layout (render only if left/right exist) */}
          {(left || right) && (
            <div className="mt-6 grid gap-10 md:grid-cols-2">
              <div
                className="text-base leading-relaxed text-body-color space-y-6
                           [&_h3]:text-white [&_h3]:font-bold [&_h3]:text-lg
                           [&_h3]:uppercase [&_h3]:tracking-wide
                           [&_h3]:pl-3 [&_h3]:border-l-4 [&_h3]:border-primary
                           [&_h3]:mt-0 [&_h3]:mb-0
                           [&_p]:mt-1"
              >
                {left}
              </div>
              <div
                className="text-base leading-relaxed text-body-color space-y-6
                           [&_h3]:text-white [&_h3]:font-bold [&_h3]:text-lg
                           [&_h3]:uppercase [&_h3]:tracking-wide
                           [&_h3]:pl-3 [&_h3]:border-l-4 [&_h3]:border-primary
                           [&_h3]:mt-0 [&_h3]:mb-0
                           [&_p]:mt-1"
              >
                {right}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* decorative svgs */}
      <span className="pointer-events-none absolute left-0 top-0 z-[-1] opacity-100">
        {/* ... keep your SVGs as before ... */}
      </span>
      <span className="pointer-events-none absolute right-0 top-0 z-[-1] opacity-100">
        {/* ... second SVG ... */}
      </span>
    </section>
  );
};

export default Breadcrumb;
