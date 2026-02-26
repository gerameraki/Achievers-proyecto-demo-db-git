"use client";

import { useState } from "react";
import ProductForm from "@/components/ProductForm";
import ProductCard from "@/components/ProductCard";
import { Product } from "@/types";

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);

  const handleAddProduct = (productData: Omit<Product, "id" | "createdAt">) => {
    const newProduct: Product = {
      ...productData,
      id: crypto.randomUUID(),
      createdAt: Date.now(),
    };

    // Add to the beginning of the list
    setProducts((prev) => [newProduct, ...prev]);
  };

  return (
    <div className="min-h-screen bg-slate-50 selection:bg-primary/20 selection:text-primary-hover">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-[1600px] mx-auto px-6 h-16 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shadow-sm">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="7" height="7"></rect>
              <rect x="14" y="3" width="7" height="7"></rect>
              <rect x="14" y="14" width="7" height="7"></rect>
              <rect x="3" y="14" width="7" height="7"></rect>
            </svg>
          </div>
          <h1 className="text-xl font-bold text-slate-800 tracking-tight">Achievers<span className="text-primary">App</span></h1>
        </div>
      </header>

      {/* Main Layout */}
      <main className="max-w-[1600px] mx-auto p-6 md:p-8">
        <div className="grid grid-cols-1 xl:grid-cols-[400px_1fr] gap-8 items-start">

          {/* Left Panel - Registration */}
          <section className="xl:sticky xl:top-24">
            <ProductForm onAddProduct={handleAddProduct} />
          </section>

          {/* Right Panel - Product Showcase */}
          <section className="bg-white/50 rounded-3xl p-6 md:p-8 border border-slate-100 min-h-[500px]">
            <div className="flex justify-between items-end mb-8">
              <div>
                <h2 className="text-2xl font-bold text-slate-800">Vitrina de Productos</h2>
                <p className="text-slate-500 mt-1 flex items-center gap-2">
                  <span className="inline-flex items-center justify-center bg-slate-200 text-slate-700 text-xs font-bold w-5 h-5 rounded-md">
                    {products.length}
                  </span>
                  {products.length === 1 ? 'Artículo registrado' : 'Artículos registrados'}
                </p>
              </div>
            </div>

            {products.length === 0 ? (
              <div className="h-[400px] flex flex-col items-center justify-center text-center max-w-sm mx-auto animate-in fade-in duration-500">
                <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-6 text-slate-400">
                  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
                    <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
                    <line x1="12" y1="22.08" x2="12" y2="12"></line>
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-slate-800 mb-2">Tu catálogo está vacío</h3>
                <p className="text-slate-500 text-sm">Registra tu primer producto en el panel izquierdo para verlo aparecer aquí instantáneamente.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </section>

        </div>
      </main>
    </div>
  );
}
