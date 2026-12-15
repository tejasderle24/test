export default function Checkbox({
  label,
  checked,
  onChange,
  variant = "inline",
}) {
  if (variant === "row") {
    return (
      <label className="flex cursor-pointer items-center justify-between border-b border-gray-200 py-4 text-sm text-gray-800 dark:border-gray-800 dark:text-gray-200">
        <span>{label}</span>
        <input
          type="checkbox"
          checked={checked}
          onChange={onChange}
          className="h-4 w-4 accent-orange-600"
        />
      </label>
    );
  }

  return (
    <label className="flex cursor-pointer items-center gap-2 text-xs text-gray-700 dark:text-gray-200">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="accent-orange-600"
      />
      <span>{label}</span>
    </label>
  );
}