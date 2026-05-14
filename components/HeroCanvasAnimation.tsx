'use client';

import { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

const TOTAL_FRAMES = 192;
const FRAME_PATH = '/frames';

export default function HeroCanvasAnimation() {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [imagesLoaded, setImagesLoaded] = useState(false);
    const [loadProgress, setLoadProgress] = useState(0);

    // Scroll progress tracking
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start start', 'end start']
    });

    // Smooth spring animation for buttery scroll
    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 50,
        damping: 40,
        restDelta: 0.0001
    });



    // Map scroll to frame index (bi-directional)
    const frameIndex = useTransform(
        smoothProgress,
        [0, 1],
        [0, TOTAL_FRAMES - 1]
    );

    // Preload all frames
    useEffect(() => {
        const loadImages = async () => {
            const imagePromises = Array.from({ length: TOTAL_FRAMES }, (_, i) => {
                return new Promise<HTMLImageElement>((resolve, reject) => {
                    const img = new Image();
                    img.src = `${FRAME_PATH}/frame_${i}.jpg`;
                    img.onload = () => {
                        // Update progress strictly
                        setLoadProgress((prev) => Math.min(prev + (100 / TOTAL_FRAMES), 100));
                        resolve(img);
                    };
                    img.onerror = (e) => {
                        console.error(`Failed to load frame_${i}.jpg`, e);
                        reject(e);
                    };
                });
            });

            try {
                const loadedImages = await Promise.all(imagePromises);
                setImages(loadedImages);
                setImagesLoaded(true);
            } catch (error) {
                console.error("Error loading images", error);
            }
        };

        loadImages();
    }, []);

    // Canvas rendering with requestAnimationFrame loop + frame interpolation
    useEffect(() => {
        if (!imagesLoaded || !canvasRef.current || images.length === 0) return;

        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d', { willReadFrequently: false });
        if (!ctx) return;

        let animFrameId: number;
        let lastRenderedFrame = -1;
        let lastBlendAlpha = -1;

        // Set canvas size (only on resize, not every frame)
        const updateCanvasSize = () => {
            const dpr = window.devicePixelRatio || 1;
            const w = window.innerWidth;
            const h = window.innerHeight;
            canvas.width = w * dpr;
            canvas.height = h * dpr;
            canvas.style.width = `${w}px`;
            canvas.style.height = `${h}px`;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            // Force re-render after resize
            lastRenderedFrame = -1;
        };
        updateCanvasSize();

        const drawImage = (img: HTMLImageElement, alpha: number) => {
            const w = window.innerWidth;
            const h = window.innerHeight;

            // Calculate scaling (cover fit - fills entire viewport)
            const scale = Math.max(w / img.width, h / img.height);
            const x = (w - img.width * scale) / 2;
            const y = (h - img.height * scale) / 2;

            ctx.globalAlpha = alpha;
            ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
        };

        const renderLoop = () => {
            const rawFrame = frameIndex.get();
            const floorFrame = Math.floor(rawFrame);
            const ceilFrame = Math.min(floorFrame + 1, TOTAL_FRAMES - 1);
            const blend = rawFrame - floorFrame; // 0..1 fractional part

            const frameA = Math.max(0, Math.min(floorFrame, TOTAL_FRAMES - 1));
            const frameB = Math.max(0, Math.min(ceilFrame, TOTAL_FRAMES - 1));

            // Quantize blend to avoid unnecessary redraws (precision ~1/100)
            const quantizedBlend = Math.round(blend * 100);

            // Only redraw if something actually changed
            if (frameA !== lastRenderedFrame || quantizedBlend !== lastBlendAlpha) {
                lastRenderedFrame = frameA;
                lastBlendAlpha = quantizedBlend;

                const w = window.innerWidth;
                const h = window.innerHeight;

                ctx.globalAlpha = 1;
                ctx.clearRect(0, 0, w, h);
                ctx.fillStyle = '#1A0F0A';
                ctx.fillRect(0, 0, w, h);

                const imgA = images[frameA];
                const imgB = images[frameB];

                if (imgA && imgB && frameA !== frameB) {
                    // Draw base frame at full opacity
                    drawImage(imgA, 1);
                    // Crossfade to next frame using fractional blend
                    drawImage(imgB, blend);
                } else if (imgA) {
                    drawImage(imgA, 1);
                }
            }

            animFrameId = requestAnimationFrame(renderLoop);
        };

        animFrameId = requestAnimationFrame(renderLoop);

        // Handle window resize
        const handleResize = () => {
            updateCanvasSize();
        };
        window.addEventListener('resize', handleResize);

        return () => {
            cancelAnimationFrame(animFrameId);
            window.removeEventListener('resize', handleResize);
        };
    }, [imagesLoaded, images, frameIndex]);

    // Text overlay animations
    const section1Opacity = useTransform(smoothProgress, [0, 0.1, 0.2, 0.25], [0, 1, 1, 0]);
    const section2Opacity = useTransform(smoothProgress, [0.3, 0.35, 0.5, 0.55], [0, 1, 1, 0]);
    const section3Opacity = useTransform(smoothProgress, [0.6, 0.65, 0.8, 0.85], [0, 1, 1, 0]);
    const section4Opacity = useTransform(smoothProgress, [0.9, 0.92, 0.98, 1], [0, 1, 1, 0]);
    const scrollIndicatorOpacity = useTransform(smoothProgress, [0, 0.1], [1, 0]);

    return (
        // Always render the container div so containerRef attaches to the DOM
        <div ref={containerRef} className="relative h-[500vh]">
            {/* Loading overlay - shown on top while images load */}
            {!imagesLoaded && (
                <div className="fixed inset-0 bg-[#1A0F0A] flex flex-col items-center justify-center z-50">
                    <div className="w-64 h-2 bg-amber-900/30 rounded-full overflow-hidden mb-4">
                        <motion.div
                            className="h-full bg-gradient-to-r from-[#D4A574] to-[#4F9C8F]"
                            initial={{ width: '0%' }}
                            animate={{ width: `${loadProgress}%` }}
                            transition={{ duration: 0.1 }}
                        />
                    </div>
                    <p className="text-amber-100/70 text-lg font-['Inter']">
                        Loading Experience... {Math.round(loadProgress)}%
                    </p>
                </div>
            )}

            <div className="sticky top-0 h-screen w-full overflow-hidden">
                <canvas
                    ref={canvasRef}
                    className="w-full h-full"
                />

                {/* Text Overlays */}
                <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                    <motion.div
                        style={{ opacity: section1Opacity }}
                        className="text-center px-4"
                    >
                        <h1 className="text-7xl md:text-9xl font-['Playfair_Display'] font-bold text-amber-50 mb-4 tracking-tight shadow-md">
                            Experience Coffee
                        </h1>
                        <p className="text-xl md:text-2xl text-amber-100/80 font-['Inter'] drop-shadow-sm">
                            Where every sip defies gravity
                        </p>
                    </motion.div>

                    <motion.div
                        style={{ opacity: section2Opacity }}
                        className="text-left px-8 md:px-16 max-w-2xl absolute left-0"
                    >
                        <h2 className="text-5xl md:text-7xl font-['Playfair_Display'] font-semibold text-amber-50 mb-3 shadow-md">
                            Crafted to Perfection
                        </h2>
                        <p className="text-lg md:text-xl text-amber-100/70 font-['Inter'] drop-shadow-sm">
                            From bean to cup, excellence floats in every drop
                        </p>
                    </motion.div>

                    <motion.div
                        style={{ opacity: section3Opacity }}
                        className="text-right px-8 md:px-16 max-w-2xl absolute right-0"
                    >
                        <h2 className="text-5xl md:text-7xl font-['Playfair_Display'] font-semibold text-amber-50 mb-3 shadow-md">

                        </h2>
                        <p className="text-lg md:text-xl text-amber-100/70 font-['Inter'] drop-shadow-sm">

                        </p>
                    </motion.div>

                    <motion.div
                        style={{ opacity: section4Opacity }}
                        className="text-center px-4"
                    >
                        <h2 className="text-6xl md:text-8xl font-['Playfair_Display'] font-bold text-amber-50 mb-6 shadow-md">
                            Discover Your Blend
                        </h2>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-8 py-4 bg-gradient-to-r from-[#4F9C8F] to-[#3D8B7F] text-white rounded-full text-lg font-semibold shadow-2xl pointer-events-auto"
                        >
                            Explore Collection ↓
                        </motion.button>
                    </motion.div>
                </div>

                {/* Scroll Indicator */}
                <motion.div
                    style={{ opacity: scrollIndicatorOpacity }}
                    className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
                >
                    <p className="text-amber-100/60 text-sm font-['Inter'] tracking-wider uppercase">
                        Scroll to Explore
                    </p>
                    <motion.div
                        animate={{ y: [0, 8, 0] }}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                        className="w-6 h-10 border-2 border-amber-100/40 rounded-full flex items-start justify-center p-2"
                    >
                        <div className="w-1 h-3 bg-amber-100/60 rounded-full" />
                    </motion.div>
                </motion.div>
            </div>
        </div>
    );
}

