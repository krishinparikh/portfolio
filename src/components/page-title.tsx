interface PageTitleProps {
  title: string;
  subtitle?: string;
}

export function PageTitle({ title, subtitle }: PageTitleProps) {
  return (
    <div className="max-w-[900px] mx-auto pt-10 pb-8 px-4 text-center max-md:px-6">
      <h1 className="mb-4">{title}</h1>
      {subtitle && <p className="!mb-0">{subtitle}</p>}
    </div>
  );
}
