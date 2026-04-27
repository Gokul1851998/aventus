// src/components/sections/InfoCard.tsx
import { Card } from '../ui/Card';

interface InfoCardProps {
  title?: string;
  text: string;
}

const InfoCard = ({ title, text }: InfoCardProps) => {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <Card className="text-center p-12 bg-gradient-to-br from-[var(--color-surface)] to-[var(--color-bg)]">
        {title && <h3 className="text-2xl font-bold mb-4" style={{ color: 'var(--color-primary)' }}>{title}</h3>}
        <p className="text-xl leading-relaxed" style={{ color: 'var(--color-text)' }}>{text}</p>
      </Card>
    </div>
  );
};

export default InfoCard;
