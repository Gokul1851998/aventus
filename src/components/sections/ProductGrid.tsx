// src/components/sections/ProductGrid.tsx
import { Button } from "../ui/Button";
import { Card } from "../ui/Card";

interface Product {
  id: number;
  name: string;
  price: string;
  category?: string;
  image?: string;
}

interface ProductGridProps {
  title: string;
  items: Product[];
}

const ProductGrid = ({ title, items }: ProductGridProps) => {
  return (
    <section className="w-full max-w-[1500px] mx-auto px-6 py-1">
      <div className="mb-2 border-b border-white/10 pb-1">
        <h2 className="text-4xl font-black tracking-tighter ">
          {title}
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
        {items.map((product) => (
          <Card
            key={product.id}
            className="group flex flex-row items-stretch h-32 p-0 border-white/10 hover:border-[var(--color-primary)] transition-all duration-300"
          >
            {/* Sidebar with dynamic color */}
            <div
              className="relative w-28 shrink-0 bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] overflow-hidden"
              style={{
                filter:
                  product.image === "pattern1" ? "hue-rotate(0deg)" :
                  product.image === "pattern2" ? "hue-rotate(90deg)" :
                  product.image === "pattern3" ? "hue-rotate(180deg)" : "hue-rotate(270deg)"
              }}
            >
                     <div className="flex  justify-center px-1 min-w-0 bg-white/5 backdrop-blur-md">
              <div className=" m-2">
                {product.category && (
                  <span className=" font-black uppercase tracking-[0.2em] text-[var(--color-primary)] filter brightness-150">
                    {product.category}
                  </span>
                )}
                <h3 className="text-xl font-bold truncate leading-tight mt-1 text-white">
                  {product.name}
                </h3>
                    <p className="text-2xl font-black mb-2 text-white">
                  {product.price}
                </p>

                    <Button
                    label="View Details"
                    className=" font-bold uppercase text-white bg-[var(--color-primary)] rounded-md hover:brightness-110 transition-all"
                    
                  />
              </div>

     
            </div>
                        </div>

            {/* Content Area - Explicitly forced to white text */}
       
          </Card>
        ))}
      </div>
    </section>
  );
};

export default ProductGrid;