type Props = {
  title: string;
  paragraph: string;
  width?: string;
  center?: boolean;
  mb?: string;
};

const SectionTitle = ({
  title,
  paragraph,
  width = "760px",
  center = false,
  mb = "72px",
}: Props) => {
  return (
    <div
      className={`w-full ${center ? "mx-auto text-center" : ""}`}
      style={{ maxWidth: width, marginBottom: mb }}
    >
      <h2 className="mb-4 text-3xl font-extrabold leading-tight text-black dark:text-white sm:text-4xl md:text-[44px]">
        {title}
      </h2>
      <p className="text-base leading-relaxed text-body-color dark:text-body-color-dark md:text-lg">
        {paragraph}
      </p>
    </div>
  );
};

export default SectionTitle;
