type NumberedStepProps = {
  number: number;
  title: string;
  description: string;
};

export function NumberedStep({ number, title, description }: NumberedStepProps) {
  return (
    <li className="rounded-xl bg-card p-6 shadow-[0_0_0_1px_var(--border)]">
      <span
        className="tabular grid h-10 w-10 place-items-center rounded-full bg-brand/15 font-bold text-brand-ink"
        aria-hidden="true"
      >
        {number}
      </span>
      <h3 className="mt-5 text-lg font-bold">{title}</h3>
      <p className="mt-1.5 text-muted-foreground">{description}</p>
    </li>
  );
}
