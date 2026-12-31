type NumberedStepProps = {
  number: number;
  title: string;
  description: string;
};

export function NumberedStep({ number, title, description }: NumberedStepProps) {
  return (
    <li>
      <span className="tabular font-display text-3xl text-brand-ink" aria-hidden="true">
        {number}
      </span>
      <h3 className="mt-3 text-lg font-bold">{title}</h3>
      <p className="mt-1.5 text-muted-foreground">{description}</p>
    </li>
  );
}
