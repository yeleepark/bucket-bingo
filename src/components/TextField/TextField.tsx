type Props = Omit<React.InputHTMLAttributes<HTMLInputElement>, "id"> & {
  name: string;
  label: string;
  error?: string;
};

/** 라벨 + 입력칸 + 오류 문구. */
export function TextField({ name, label, error, className = "", ...rest }: Props) {
  const errorId = `${name}-error`;
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={name} className="text-[13px] font-bold text-ink-2">
        {label}
      </label>
      <input
        {...rest}
        id={name}
        name={name}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={`min-h-12 w-full rounded-base border-[1.5px] border-ink bg-paper px-3 text-[16px] placeholder:text-ink-3 ${className}`}
      />
      {error ? (
        <p id={errorId} role="alert" className="text-[13px] font-bold">
          {error}
        </p>
      ) : null}
    </div>
  );
}
