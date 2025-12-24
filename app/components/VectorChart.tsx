'use client';

import { motion } from "framer-motion";
import { Point2D } from "@/lib/vector-math";
import { ResponsiveContainer, ScatterChart, Scatter, XAxis, YAxis, ZAxis, Tooltip, Cell, ReferenceDot, ReferenceLine } from "recharts";

interface VectorChartProps {
    vectors?: {
        query: Point2D;
        original: Point2D;
        refined: Point2D;
    };
}

export function VectorChart({ vectors }: VectorChartProps) {
    if (!vectors) {
        return (
            <div className="w-full h-full flex items-center justify-center text-neutral-500 text-sm border border-dashed border-neutral-800 rounded-lg">
                Run simulation to view vector proximity
            </div>
        );
    }

    // Prepare data for Recharts
    const data = [
        { x: vectors.query.x, y: vectors.query.y, name: "Query Intent", color: "#8b5cf6", r: 100 }, // Violet
        { x: vectors.refined.x, y: vectors.refined.y, name: "Refined Text (Signal)", color: "#f97316", r: 80 }, // Orange
        { x: vectors.original.x, y: vectors.original.y, name: "Original Text (Diluted)", color: "#64748b", r: 60 }, // Slate
    ];

    // Calculate generic domains to keep query center-ish mostly positive if using standard math
    // Our projection puts Query at 0,0. Recharts handles negative defaults well?
    // Let's add some padding. Max value will drive scale.
    const maxX = Math.max(Math.abs(vectors.original.x), Math.abs(vectors.refined.x)) * 1.2 || 1;
    const maxY = Math.max(Math.abs(vectors.original.y), Math.abs(vectors.refined.y)) * 1.2 || 1;
    const maxVal = Math.max(maxX, maxY);

    return (
        <div className="w-full h-full relative">
            {/* Background Grid simulation */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_100%)] pointer-events-none" />

            <ResponsiveContainer width="100%" height="100%">
                <ScatterChart
                    margin={{
                        top: 20,
                        right: 20,
                        bottom: 80,
                        left: 20,
                    }}
                >
                    {/* Hidden Axes for scaling but keeping it clean */}
                    <XAxis type="number" dataKey="x" name="Dimension 1" hide domain={[-maxVal / 2, maxVal]} />
                    <YAxis type="number" dataKey="y" name="Dimension 2" hide domain={[-maxVal / 2, maxVal]} />

                    <Tooltip
                        cursor={{ strokeDasharray: '3 3', stroke: 'rgba(255,255,255,0.1)' }}
                        contentStyle={{
                            backgroundColor: 'rgba(5, 5, 5, 0.9)',
                            backdropFilter: 'blur(8px)',
                            borderColor: 'rgba(255,255,255,0.1)',
                            color: '#fff',
                            borderRadius: '12px',
                            boxShadow: '0 4px 12px rgba(0,0,0,0.5)'
                        }}
                        itemStyle={{ color: '#f8fafc', fontSize: '12px', fontFamily: 'monospace' }}
                    />

                    {/* Lines connecting Query to points */}
                    <ReferenceLine
                        segment={[{ x: vectors.query.x, y: vectors.query.y }, { x: vectors.refined.x, y: vectors.refined.y }]}
                        stroke="#f97316"
                        strokeDasharray="4 4"
                        strokeOpacity={0.6}
                        strokeWidth={2}
                    />
                    <ReferenceLine
                        segment={[{ x: vectors.query.x, y: vectors.query.y }, { x: vectors.original.x, y: vectors.original.y }]}
                        stroke="#64748b"
                        strokeDasharray="4 4"
                        strokeOpacity={0.4}
                        strokeWidth={1.5}
                    />

                    <Scatter name="Vectors" data={data}>
                        {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} stroke="rgba(255,255,255,0.8)" strokeWidth={2} />
                        ))}
                    </Scatter>

                </ScatterChart>
            </ResponsiveContainer>

            <div className="absolute bottom-4 right-4 flex flex-col gap-2 text-xs font-medium text-neutral-400 glass-panel p-3 rounded-xl border-neutral-800">
                <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-[#8b5cf6] shadow-[0_0_8px_rgba(139,92,246,0.5)]"></span> Search Intent</div>
                <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-[#f97316] shadow-[0_0_8px_rgba(249,115,22,0.5)]"></span> Semantic Signal</div>
                <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-[#64748b] opacity-80"></span> Noise / Diluted</div>
            </div>

        </div>
    );
}
