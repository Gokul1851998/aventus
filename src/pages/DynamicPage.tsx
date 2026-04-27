// src/pages/DynamicPage.tsx
import { useParams } from 'react-router-dom';
import { useConfig } from '../hooks/useConfig'; 
import { ComponentResolver } from '../components/ComponentResolver';

const DynamicPage = () => {
  const { getPageConfig } = useConfig();
  const { pageId } = useParams(); // e.g., "home", "products"

  const pageData = getPageConfig(pageId || 'home');

  if (!pageData) return <div>Page not found</div>;

  return (
    <main>
      {pageData.sections.map((section: any, index: number) => (
        <ComponentResolver key={index} section={section} />
      ))}
    </main>
  );
};

export default DynamicPage;