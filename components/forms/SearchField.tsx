import { useId, type ComponentPropsWithoutRef } from "react";
import Field from "./Field";

type SearchProps = Omit<ComponentPropsWithoutRef<"input">, "type" | "className">;

export default function SearchField({ id, ...props }: SearchProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  return (
    <div className="lead-fields compact-search-field min-w-0 flex-1">
      <Field id={inputId} label="Поиск">
        <input {...props} id={inputId} type="search" className="lead-input" />
      </Field>
    </div>
  );
}
