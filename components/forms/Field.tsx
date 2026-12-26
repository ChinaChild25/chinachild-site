import type { ReactNode } from "react";

/** Поле с подписью внутри: при вводе подпись встаёт в разрыв рамки. */
export default function Field({
  id,
  label,
  required,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  children: ReactNode;
}) {
  const mark = required ? <span className="lead-required">&nbsp;*</span> : null;
  return (
    <div className="lead-field">
      {children}
      <label htmlFor={id} className="lead-label">
        {label}
        {mark}
      </label>
      <fieldset aria-hidden="true" className="lead-notch">
        <legend>
          <span>
            {label}
            {mark}
          </span>
        </legend>
      </fieldset>
    </div>
  );
}
