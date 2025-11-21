import Link from "next/link";
import React from "react";

const Breadcrumb = ({
  pageName,
  left,
  right,
}: {
  pageName: string;
  left: React.ReactNode;
  right: React.ReactNode;
}) => {
  return (
    <section className="relative z-10 overflow-hidden pt-24 lg:pt-32">
      <div className="container">
        {/* widen the readable area */}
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
          <h1 className="mb-8 text-3xl font-extrabold text-white sm:text-4xl">
            {pageName}
          </h1>

          {/* two-column content */}
          <div className="grid gap-10 md:grid-cols-2">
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
        </div>
      </div>

      {/* decorative svgs */}
      <span className="pointer-events-none absolute left-0 top-0 z-[-1] opacity-100">
        <svg width="287" height="254" viewBox="0 0 287 254" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path opacity="0.1" d="M286.5 0.5L-14.5 254.5V69.5L286.5 0.5Z" fill="url(#p0)" />
          <defs>
            <linearGradient id="p0" x1="-40.5" y1="117" x2="301.926" y2="-97.1485" gradientUnits="userSpaceOnUse">
              <stop stopColor="#4A6CF7" /><stop offset="1" stopColor="#4A6CF7" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </span>
      <span className="pointer-events-none absolute right-0 top-0 z-[-1] opacity-100">
        <svg width="628" height="258" viewBox="0 0 628 258" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path opacity="0.1" d="M669.125 257.002L345.875 31.9983L524.571 -15.8832L669.125 257.002Z" fill="url(#p1)" />
          <path opacity="0.1" d="M0.0716 182.78L101.988 -15.0769L142.154 81.4093L0.0716 182.78Z" fill="url(#p2)" />
          <defs>
            <linearGradient id="p1" x1="644" y1="221" x2="429.946" y2="37.0429" gradientUnits="userSpaceOnUse">
              <stop stopColor="#4A6CF7" /><stop offset="1" stopColor="#4A6CF7" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="p2" x1="18.3648" y1="166.016" x2="105.377" y2="32.3398" gradientUnits="userSpaceOnUse">
              <stop stopColor="#4A6CF7" /><stop offset="1" stopColor="#4A6CF7" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </span>
    </section>
  );
};

export default Breadcrumb;
