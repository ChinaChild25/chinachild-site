type ComparisonProps = {
  names: readonly string[];
  rows: readonly { feature: string; values: readonly string[] }[];
  selected?: number;
};

export default function MobileComparison({ names, rows, selected }: ComparisonProps) {
  return (
    <div className="cs-comparison" data-selected={selected}>
      {rows.map(({ feature, values }, index) => (
        <details key={feature} open={index === 0}>
          <summary>{feature}</summary>
          <dl>
            {values.map((value, column) => (
              <div key={names[column]} data-first={selected === column || undefined}>
                <dt>{names[column]}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </details>
      ))}
    </div>
  );
}
