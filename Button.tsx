import type { MouseEventHandler } from "react";
import LiquidGlass from "./LiquidGlass";

export function Button({ children, margin, onClick, color, type, variant }: { children?: React.ReactNode; margin: number; onClick?: MouseEventHandler<HTMLButtonElement>; color?: string; type?: any; variant?: "capsule" | "regular"; }) {
    const colors: {
        blue: string;
        red: string;
        green: string;
        yellow: string;
        purple: string;
    } = {
        blue: variant === "regular" ? "bg-blue-500 px-2 py-1 rounded-xl text-white text-md transition-all duration-300 ease-in-out hover:bg-blue-600 active:bg-blue-400" : " px-2 py-1 text-blue-500 text-md transition-all duration-300 ease-in-out bg-slate-800 rounded-[16px] hover:bg-slate-700 active:bg-slate-600",
        red: variant === "regular" ? "bg-red-500 px-2 py-1 rounded-xl text-white text-md transition-all duration-300 ease-in-out hover:bg-red-600 active:bg-red-400" : " px-2 py-1 text-red-500 text-md transition-all duration-300 ease-in-out bg-slate-800 rounded-[16px] hover:bg-slate-700 active:bg-slate-600",
        green: variant === "regular" ? "bg-emerald-500 px-2 py-1 rounded-xl text-white text-md transition-all duration-300 ease-in-out hover:bg-emerald-600 active:bg-emerald-400" : " px-2 py-px text-green-500 text-md transition-all duration-300 ease-in-out bg-slate-800 rounded-[16px] hover:bg-slate-700 active:bg-slate-600",
        yellow: variant === "regular" ? "bg-yellow-500 px-2 py-1 rounded-xl text-white text-md transition-all duration-300 ease-in-out hover:bg-yellow-600 active:bg-yellow-400" : " px-2 py-1 text-yellow-500 text-md transition-all duration-300 ease-in-out bg-slate-800 rounded-[16px] hover:bg-slate-700 active:bg-slate-600",
        purple: variant === "regular" ? "bg-purple-500 px-2 py-1 rounded-xl text-white text-md transition-all duration-300 ease-in-out hover:bg-purple-600 active:bg-purple-400" : " px-2 py-px text-purple-500 text-md transition-all duration-300 ease-in-out bg-slate-800 rounded-[16px] hover:bg-slate-700 active:bg-slate-600",
    };

    return (
        <>
            <button style={{
                margin: `${margin * 4}px`,
            }} type={type} onClick={onClick} className={colors[color as keyof typeof colors] || colors.blue}>
                {children}
            </button>
        </>
    )
}

export function GlassButton({ children, containerClassname, type, onClick, className }: any) {
    return <button type={type} onClick={onClick} className={`transition-all duration-500 ease-in-out active:scale-120 ${containerClassname}`}>
        <LiquidGlass className={`w-fit h-fit p-1.5 flex justify-center rounded-full items-center ${className}`}>
            {children}
        </LiquidGlass>
    </button>;
}