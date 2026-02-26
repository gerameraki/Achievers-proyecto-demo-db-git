"use client";

import { useState } from "react";
import { Product } from "@/types";

interface ProductFormProps {
    onAddProduct: (product: Omit<Product, "id" | "createdAt">) => void;
}

export default function ProductForm({ onAddProduct }: ProductFormProps) {
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name || !description || !price) return;

        onAddProduct({
            name,
            description,
            price: parseFloat(price),
        });

        // Reset form
        setName("");
        setDescription("");
        setPrice("");
    };

    return (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col h-full w-full max-w-md mx-auto xl:max-w-none">
            <div className="mb-6">
                <h2 className="text-2xl font-bold text-slate-800">Registrar Producto</h2>
                <p className="text-slate-500 text-sm mt-1">Ingresa los detalles para añadir un nuevo artículo al catálogo.</p>
            </div>

            <form onSubmit={handleSubmit} className="flex-1 flex flex-col gap-5">
                <div className="space-y-1.5 flex-1">
                    <label htmlFor="name" className="block text-sm font-semibold text-slate-700">
                        Nombre del producto
                    </label>
                    <input
                        type="text"
                        id="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none bg-slate-50 focus:bg-white text-slate-900 placeholder:text-slate-400"
                        placeholder="Ej. Computadora portátil"
                        required
                    />
                </div>

                <div className="space-y-1.5 flex-1">
                    <label htmlFor="description" className="block text-sm font-semibold text-slate-700">
                        Detalle
                    </label>
                    <textarea
                        id="description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none bg-slate-50 focus:bg-white resize-none text-slate-900 placeholder:text-slate-400 h-32"
                        placeholder="Describe las características principales..."
                        required
                    />
                </div>

                <div className="space-y-1.5 flex-1">
                    <label htmlFor="price" className="block text-sm font-semibold text-slate-700">
                        Valor
                    </label>
                    <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 font-medium">$</span>
                        <input
                            type="number"
                            id="price"
                            value={price}
                            onChange={(e) => setPrice(e.target.value)}
                            className="w-full pl-8 pr-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none bg-slate-50 focus:bg-white text-slate-900 placeholder:text-slate-400"
                            placeholder="0.00"
                            min="0"
                            step="0.01"
                            required
                        />
                    </div>
                </div>

                <button
                    type="submit"
                    className="mt-4 w-full bg-primary hover:bg-primary-hover text-white font-semibold py-3.5 px-6 rounded-xl transition-all shadow-[0_4px_14px_0_rgba(227,97,74,0.39)] hover:shadow-[0_6px_20px_rgba(227,97,74,0.23)] hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="12" y1="5" x2="12" y2="19"></line>
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                    </svg>
                    Agregar Producto
                </button>
            </form>
        </div>
    );
}
