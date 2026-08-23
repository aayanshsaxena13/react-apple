export default function LiquidGlass({ children, className }: {
    children?: any;
    className?: string;
}) {
    return (
        <div className={`
        bg-linear-to-br from-slate-400/20 via-slate-400/10 to-slate-400/5
        backdrop-blur-lg
        shadow-lg
        shadow-white/10
 ${className}`
        }>
            {children}
        </div>
    );
}