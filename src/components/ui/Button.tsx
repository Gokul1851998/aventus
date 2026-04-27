// src/components/ui/Button.tsx
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  variant?: 'primary' | 'secondary';
}

export const Button = ({ label, variant = 'primary', className = "", ...props }: ButtonProps) => {
  const getVariantStyle = () => {
    if (variant === 'primary') {
      return { 
        backgroundColor: 'var(--color-primary)',
        color: '#ffffff',
        borderColor: 'var(--color-primary)'
      };
    }
    return { 
      backgroundColor: 'transparent',
      color: 'var(--color-text)',
      borderColor: 'var(--color-border)'
    };
  };

  return (
    <button
      {...props}
      className={`px-8 py-3 font-semibold transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 active:scale-95 border-2 ${className}`}
      style={{ 
        ...getVariantStyle(),
        borderRadius: 'calc(var(--border-radius) / 2)' 
      }}
    >
      {label}
    </button>
  );
};