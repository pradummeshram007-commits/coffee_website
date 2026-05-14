'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

// ─── Menu Data ───────────────────────────────────────────────────
interface MenuItem {
    id: string;
    name: string;
    description: string;
    price: string;
    tags: string[];
    popular?: boolean;
    newItem?: boolean;
}

interface MenuCategory {
    id: string;
    name: string;
    icon: string;
    items: MenuItem[];
}

const menuCategories: MenuCategory[] = [
    {
        id: 'espresso',
        name: 'Espresso',
        icon: '☕',
        items: [
            { id: 'e1', name: 'Classic Espresso', description: 'Pure, bold single-origin shot with a velvety crema layer', price: '$2.50', tags: ['Bold', 'Classic'], popular: true },
            { id: 'e2', name: 'Double Ristretto', description: 'Concentrated, intensely flavorful short pull with caramel notes', price: '$3.00', tags: ['Intense', 'Short Pull'] },
            { id: 'e3', name: 'Espresso Macchiato', description: 'Marked with a delicate dollop of steamed milk foam', price: '$3.25', tags: ['Espresso', 'Foam'] },
            { id: 'e4', name: 'Lungo', description: 'A longer pull for a smoother, more balanced espresso experience', price: '$3.00', tags: ['Smooth', 'Extended'] },
        ]
    },
    {
        id: 'classics',
        name: 'Classics',
        icon: '✦',
        items: [
            { id: 'c1', name: 'Cappuccino', description: 'Perfect harmony of espresso, steamed milk, and rich, velvety foam', price: '$3.50', tags: ['Espresso', 'Foam'], popular: true },
            { id: 'c2', name: 'Caffè Latte', description: 'Silky smooth steamed milk poured over a rich espresso base', price: '$4.00', tags: ['Creamy', 'Smooth'], popular: true },
            { id: 'c3', name: 'Mocha', description: 'Indulgent blend of dark chocolate, espresso, and steamed milk', price: '$4.50', tags: ['Chocolate', 'Rich'] },
            { id: 'c4', name: 'Americano', description: 'Bold espresso mellowed with hot water for a clean, full-bodied cup', price: '$3.00', tags: ['Bold', 'Clean'] },
            { id: 'c5', name: 'Flat White', description: 'Velvety micro-foam over a double shot for a strong, creamy taste', price: '$4.25', tags: ['Strong', 'Velvety'], newItem: true },
        ]
    },
    {
        id: 'specialty',
        name: 'Specialty',
        icon: '◆',
        items: [
            { id: 's1', name: 'Caramel Cloud Latte', description: 'Cloud-like cold foam infused with caramel drizzle over iced espresso', price: '$5.50', tags: ['Iced', 'Caramel'], newItem: true },
            { id: 's2', name: 'Lavender Honey Latte', description: 'Aromatic lavender syrup with raw honey and steamed oat milk', price: '$5.75', tags: ['Floral', 'Honey'], newItem: true },
            { id: 's3', name: 'Matcha Espresso Fusion', description: 'Ceremonial-grade matcha meets a shot of espresso with oat milk', price: '$5.50', tags: ['Matcha', 'Fusion'] },
            { id: 's4', name: 'Vanilla Bean Cortado', description: 'Real Madagascar vanilla infused cortado with silky steamed milk', price: '$4.75', tags: ['Vanilla', 'Cortado'] },
            { id: 's5', name: 'Spiced Chai Affogato', description: 'Warm spiced chai poured over a scoop of artisan vanilla gelato', price: '$6.00', tags: ['Chai', 'Gelato'], popular: true },
        ]
    },
    {
        id: 'cold',
        name: 'Cold Brews',
        icon: '❄',
        items: [
            { id: 'cb1', name: 'Nitro Cold Brew', description: 'Silky, cascading cold brew infused with nitrogen for a creamy finish', price: '$4.50', tags: ['Nitro', 'Smooth'], popular: true },
            { id: 'cb2', name: 'Cold Brew Tonic', description: 'Refreshing cold brew combined with premium tonic water and citrus', price: '$5.00', tags: ['Tonic', 'Refreshing'] },
            { id: 'cb3', name: 'Vietnamese Iced Coffee', description: 'Bold dark roast dripped over sweetened condensed milk on ice', price: '$4.75', tags: ['Sweet', 'Bold'] },
            { id: 'cb4', name: 'Coconut Cold Brew', description: 'Cold brew blended with creamy coconut milk and a hint of vanilla', price: '$5.25', tags: ['Coconut', 'Tropical'], newItem: true },
        ]
    },
    {
        id: 'pastries',
        name: 'Pastries',
        icon: '🥐',
        items: [
            { id: 'p1', name: 'Butter Croissant', description: 'Flaky, golden layers of pure French butter pastry', price: '$3.50', tags: ['Flaky', 'Butter'] },
            { id: 'p2', name: 'Chocolate Fondant', description: 'Warm dark chocolate cake with a molten center, served with cream', price: '$6.50', tags: ['Chocolate', 'Warm'], popular: true },
            { id: 'p3', name: 'Almond Biscotti', description: 'Twice-baked Italian cookies with toasted almonds, perfect for dipping', price: '$2.75', tags: ['Crunchy', 'Almond'] },
            { id: 'p4', name: 'Cinnamon Swirl', description: 'Soft, pillowy dough swirled with cinnamon sugar and cream cheese glaze', price: '$4.00', tags: ['Cinnamon', 'Sweet'], newItem: true },
        ]
    },
];

// ─── Component ───────────────────────────────────────────────────
export default function MenuPage() {
    const [activeCategory, setActiveCategory] = useState('espresso');

    const currentCategory = menuCategories.find(c => c.id === activeCategory) || menuCategories[0];

    return (
        <main className="bg-[#1A0F0A] min-h-screen relative overflow-hidden">
            {/* ── Background Decorations ── */}
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-[#4F9C8F]/5 rounded-full blur-[120px]" />
                <div className="absolute bottom-[-15%] left-[-10%] w-[500px] h-[500px] bg-[#D4A574]/5 rounded-full blur-[100px]" />
                <div className="absolute top-[40%] left-[50%] w-[300px] h-[300px] bg-[#4F9C8F]/3 rounded-full blur-[80px]" />
            </div>

            {/* ── Floating Back Button ── */}
            <Link href="/">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                    className="fixed top-8 left-8 z-50 flex items-center gap-3 px-5 py-3 bg-[#2D1810]/80 backdrop-blur-xl border border-[#5A4034]/50 rounded-full cursor-pointer hover:border-[#4F9C8F]/60 transition-all duration-300 group"
                >
                    <motion.span
                        className="text-[#F5E6D3] text-lg"
                        whileHover={{ x: -3 }}
                    >
                        ←
                    </motion.span>
                    <span className="text-[#C9B8A0] text-sm font-['Inter'] group-hover:text-[#F5E6D3] transition-colors">
                        Back
                    </span>
                </motion.div>
            </Link>

            {/* ── Hero Header ── */}
            <section className="relative z-10 pt-28 pb-8 px-4 md:px-8">
                <div className="max-w-6xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="mb-3"
                    >
                        <span className="text-[#4F9C8F] text-sm font-['Inter'] tracking-[0.3em] uppercase">
                            Artisan Coffee
                        </span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.1 }}
                        className="text-6xl md:text-8xl font-['Playfair_Display'] font-bold text-[#F5E6D3] mb-5 tracking-tight"
                    >
                        Our Menu
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-lg md:text-xl text-[#C9B8A0]/80 font-['Inter'] max-w-xl mx-auto leading-relaxed"
                    >
                        Every cup tells a story — discover yours from our carefully curated selection
                    </motion.p>

                    {/* Decorative line */}
                    <motion.div
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="mt-10 mx-auto w-32 h-[1px] bg-gradient-to-r from-transparent via-[#4F9C8F] to-transparent"
                    />
                </div>
            </section>

            {/* ── Category Tabs ── */}
            <section className="relative z-10 py-8 px-4">
                <div className="max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="flex flex-wrap justify-center gap-3"
                    >
                        {menuCategories.map((category, i) => (
                            <motion.button
                                key={category.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.4 + i * 0.05 }}
                                onClick={() => setActiveCategory(category.id)}
                                className={`
                                    relative px-6 py-3 rounded-full text-sm font-['Inter'] font-medium
                                    transition-all duration-400 cursor-pointer
                                    ${activeCategory === category.id
                                        ? 'bg-gradient-to-r from-[#4F9C8F] to-[#3D8B7F] text-white shadow-lg shadow-[#4F9C8F]/30'
                                        : 'bg-[#2D1810]/60 text-[#C9B8A0] border border-[#5A4034]/40 hover:border-[#4F9C8F]/40 hover:text-[#F5E6D3]'
                                    }
                                `}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.97 }}
                            >
                                <span className="mr-2">{category.icon}</span>
                                {category.name}
                            </motion.button>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* ── Menu Items Grid ── */}
            <section className="relative z-10 py-8 pb-24 px-4 md:px-8">
                <div className="max-w-6xl mx-auto">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeCategory}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.4 }}
                        >
                            {/* Category Title */}
                            <div className="flex items-center gap-4 mb-10">
                                <span className="text-3xl">{currentCategory.icon}</span>
                                <h2 className="text-3xl md:text-4xl font-['Playfair_Display'] font-semibold text-[#F5E6D3]">
                                    {currentCategory.name}
                                </h2>
                                <div className="flex-1 h-[1px] bg-gradient-to-r from-[#5A4034]/60 to-transparent" />
                                <span className="text-[#C9B8A0]/50 text-sm font-['Inter']">
                                    {currentCategory.items.length} items
                                </span>
                            </div>

                            {/* Items Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                {currentCategory.items.map((item, index) => (
                                    <motion.div
                                        key={item.id}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.4, delay: index * 0.08 }}
                                        whileHover={{ scale: 1.02, y: -2 }}
                                        className="group relative bg-[#2D1810]/50 backdrop-blur-sm rounded-2xl p-6 border border-[#5A4034]/30 hover:border-[#4F9C8F]/50 transition-all duration-300 cursor-pointer overflow-hidden"
                                    >
                                        {/* Hover glow effect */}
                                        <div className="absolute inset-0 bg-gradient-to-br from-[#4F9C8F]/0 to-[#4F9C8F]/0 group-hover:from-[#4F9C8F]/5 group-hover:to-transparent transition-all duration-500 rounded-2xl" />

                                        <div className="relative z-10">
                                            {/* Top row: Name + Price */}
                                            <div className="flex items-start justify-between mb-3">
                                                <div className="flex-1">
                                                    <div className="flex items-center gap-2 mb-1">
                                                        <h3 className="text-xl font-['Playfair_Display'] font-semibold text-[#F5E6D3] group-hover:text-white transition-colors">
                                                            {item.name}
                                                        </h3>
                                                        {item.popular && (
                                                            <span className="px-2 py-0.5 text-[10px] font-['Inter'] font-semibold uppercase tracking-wider bg-[#FFD700]/15 text-[#FFD700] rounded-full border border-[#FFD700]/20">
                                                                Popular
                                                            </span>
                                                        )}
                                                        {item.newItem && (
                                                            <span className="px-2 py-0.5 text-[10px] font-['Inter'] font-semibold uppercase tracking-wider bg-[#4F9C8F]/15 text-[#4F9C8F] rounded-full border border-[#4F9C8F]/20">
                                                                New
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>

                                                <span className="text-2xl font-['Inter'] font-bold text-[#F5E6D3] ml-4 whitespace-nowrap">
                                                    {item.price}
                                                </span>
                                            </div>

                                            {/* Description */}
                                            <p className="text-sm text-[#C9B8A0]/80 font-['Inter'] leading-relaxed mb-4">
                                                {item.description}
                                            </p>

                                            {/* Tags + Add Button */}
                                            <div className="flex items-center justify-between">
                                                <div className="flex flex-wrap gap-2">
                                                    {item.tags.map(tag => (
                                                        <span
                                                            key={tag}
                                                            className="px-3 py-1 text-[11px] font-['Inter'] text-[#C9B8A0]/60 bg-[#3D2820]/60 rounded-full border border-[#5A4034]/20"
                                                        >
                                                            {tag}
                                                        </span>
                                                    ))}
                                                </div>

                                                <motion.button
                                                    whileHover={{ scale: 1.15, rotate: 90 }}
                                                    whileTap={{ scale: 0.9 }}
                                                    className="w-10 h-10 rounded-full bg-gradient-to-br from-[#4F9C8F] to-[#3D8B7F] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-lg shadow-[#4F9C8F]/20 flex-shrink-0"
                                                >
                                                    <span className="text-white text-xl font-bold leading-none">+</span>
                                                </motion.button>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </section>

            {/* ── Footer Note ── */}
            <section className="relative z-10 pb-16 px-4">
                <div className="max-w-6xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="py-10 border-t border-[#5A4034]/20"
                    >
                        <p className="text-[#C9B8A0]/40 text-sm font-['Inter']">
                            All prices include tax • Ask about our seasonal specials
                        </p>
                        <div className="mt-4 flex items-center justify-center gap-6">
                            <span className="text-[#C9B8A0]/30 text-xs font-['Inter']">☕ Ethically Sourced</span>
                            <span className="text-[#5A4034]/40">|</span>
                            <span className="text-[#C9B8A0]/30 text-xs font-['Inter']">🌱 Organic Options</span>
                            <span className="text-[#5A4034]/40">|</span>
                            <span className="text-[#C9B8A0]/30 text-xs font-['Inter']">🥛 Plant Milk Available</span>
                        </div>
                    </motion.div>
                </div>
            </section>
        </main>
    );
}
