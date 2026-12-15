export default function Input({
  label,
  icon: Icon,
  className = "",
  containerClassName = "",
  ...props
}) {
  return (
    <label className={`flex flex-col gap-1.5 text-sm ${containerClassName}`}>
      {label && (
        <span className="font-medium text-gray-600 dark:text-gray-300">
          {label}
        </span>
      )}
      <div className="relative flex items-center">
        {Icon && (
          <Icon
            size={18}
            className="pointer-events-none absolute left-3 text-gray-400"
          />
        )}
        <input
          className={`h-10 w-full rounded-lg border border-gray-300 bg-white px-3 text-gray-800 outline-none transition-colors focus:border-orange-500 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100 ${
            Icon ? "pl-10" : ""
          } ${className}`}
          {...props}
        />
      </div>
    </label>
  );
}