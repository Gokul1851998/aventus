// src/components/ui/Input.tsx
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export const Input = ({ label, className = "", ...props }: InputProps) => {
  return (
    <div className={`flex flex-col gap-2 mb-4 w-full ${className}`}>
      <label 
        className="text-sm font-semibold tracking-wide"
        style={{ color: 'var(--color-muted)' }}
      >
        {label}
      </label>
      <input
        {...props}
        className="px-4 py-3 outline-none focus:ring-2 transition-all shadow-sm w-full"
        style={{ 
          backgroundColor: 'var(--color-surface)',
          color: 'var(--color-text)',
          borderRadius: 'calc(var(--border-radius) / 2)',
          border: '1px solid var(--color-border)',
          // Use primary color for the focus ring
          outlineColor: 'var(--color-primary)' 
        }}
      />
    </div>
  );
};
