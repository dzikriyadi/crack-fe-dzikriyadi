type LoginFieldProps = {
  id: string;
  label: string;
  placeholder: string;
  type: "email" | "password";
};

export function LoginField({ id, label, placeholder, type }: LoginFieldProps) {
  return (
    <div className="space-y-2">
      <label
        className="ml-1 text-[0.75rem] font-bold uppercase tracking-widest text-on-surface-variant/80"
        htmlFor={id}
      >
        {label}
      </label>
      <input
        className="h-14 w-full rounded-lg border-none bg-surface-container-high px-5 text-on-surface outline-none transition-all duration-300 placeholder:text-outline/50 focus:bg-surface-container-lowest focus:ring-1 focus:ring-primary"
        id={id}
        name={id}
        placeholder={placeholder}
        type={type}
      />
    </div>
  );
}
