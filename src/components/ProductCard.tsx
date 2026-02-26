import { Product } from "@/types";

interface ProductCardProps {
    product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
    // Format price
    const formattedPrice = new Intl.NumberFormat("es-MX", {
        style: "currency",
        currency: "MXN",
    }).format(product.price);

    return (
        <div className="group bg-white rounded-2xl p-5 border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300 hover:border-primary/20 flex flex-col h-full animate-in fade-in slide-in-from-bottom-4 relative overflow-hidden">
            {/* Decorative accent top */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary/30 to-primary/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>

            <div className="flex justify-between items-start mb-3 gap-2">
                <h3 className="font-bold text-lg text-slate-800 line-clamp-2 leading-tight flex-1">
                    {product.name}
                </h3>
                <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary whitespace-nowrap">
                    Nuevo
                </span>
            </div>

            <p className="text-slate-500 text-sm mb-6 flex-1 line-clamp-3">
                {product.description}
            </p>

            <div className="mt-auto pt-4 border-t border-slate-50 flex items-center justify-between">
                <span className="text-xs font-medium text-slate-400">Precio de Venta</span>
                <span className="text-xl font-black text-slate-900">
                    {formattedPrice}
                </span>
            </div>
        </div>
    );
}
