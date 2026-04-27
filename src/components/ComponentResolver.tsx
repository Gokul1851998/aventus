// src/components/ComponentResolver.tsx
import Hero from './sections/Hero';
import ProductGrid from './sections/ProductGrid';
import ProfileCard from './sections/ProfileCard';
import InfoCard from './sections/InfoCard';

const COMPONENT_MAP: Record<string, React.FC<any>> = {
  HERO_SECTION: Hero,
  PRODUCT_GRID: ProductGrid,
  USER_PROFILE_CARD: ProfileCard,
  INFO_CARD: InfoCard,
};

export const ComponentResolver = ({ section }) => {
  const Component = COMPONENT_MAP[section.type];

  if (!Component) {
    return <p>Component type "{section.type}" not implemented.</p>;
  }

  // Pass the data from the config directly as props
  return <Component {...section.data} />;
};