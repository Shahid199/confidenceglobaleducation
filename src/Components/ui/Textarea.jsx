export function Textarea({ className = "", ...props }) {
  return (
    <textarea
      className={`border rounded-md px-3 py-2 outline-none ${className}`}
      {...props}
    />
  );
}