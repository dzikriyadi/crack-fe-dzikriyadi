type RegisterFieldProps = {
  id: string;
  label: string;
  placeholder: string;
  type: "email" | "password" | "tel" | "text";
};

export function RegisterField({
  id,
  label,
  placeholder,
  type,
}: RegisterFieldProps) {
  return (
    <div className="space-y-1.5">
      <label
        className="pl-1 text-[0.75rem] font-semibold uppercase tracking-[0.05em] text-on-surface-variant"
        htmlFor={id}
      >
        {label}
      </label>
      <input
        className="w-full rounded-lg border-none bg-surface-container-high px-4 py-3.5 text-on-surface transition-all duration-300 placeholder:text-outline/50 focus:bg-surface-container-lowest focus:ring-1 focus:ring-primary-container"
        id={id}
        name={id}
        placeholder={placeholder}
        type={type}
      />
    </div>
  );
}
