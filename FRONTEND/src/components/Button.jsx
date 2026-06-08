export default function Button({
  children,
  onClick,
  type = "submit",
  loading = false,
  disabled = false,
  fullWidth = true,
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`
        bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg
        disabled:opacity-60 transition
        ${fullWidth ? "w-full" : "w-auto"}
      `}
    >
      {loading ? "Loading..." : children}
    </button>
  );
}
