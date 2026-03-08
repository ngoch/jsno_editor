export default function ErrorDisplay({ error }) {
  if (!error) return null;

  return (
    <div className="flex items-start gap-2.5 px-4 py-2.5 bg-red-950/50 border border-red-800/60 rounded-lg text-sm">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 20 20"
        fill="currentColor"
        className="size-4 text-red-400 mt-0.5 shrink-0"
      >
        <path
          fillRule="evenodd"
          d="M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Zm-8-5a.75.75 0 0 1 .75.75v4.5a.75.75 0 0 1-1.5 0v-4.5A.75.75 0 0 1 10 5Zm0 10a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"
          clipRule="evenodd"
        />
      </svg>
      <div className="min-w-0">
        <span className="text-red-300 font-medium">Invalid JSON</span>
        <span className="text-red-400/80 ml-2">{error}</span>
      </div>
    </div>
  );
}
