import { Feature } from "@/types/feature";

const SingleFeature = ({ feature }: { feature: Feature }) => {
  const { icon, title, paragraph } = feature;

  return (
    <article className="group relative w-full overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_8px_40px_-8px_rgba(74,108,247,0.35)] dark:bg-white/5">
      {/* icon */}
      <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/20 transition-colors group-hover:bg-primary/15">
        {icon}
      </div>

      <h3 className="mb-3 text-xl font-bold text-black dark:text-white sm:text-2xl">
        {title}
      </h3>
      <p className="text-base leading-relaxed text-body-color dark:text-body-color-dark">
        {paragraph}
      </p>
    </article>
  );
};

export default SingleFeature;
