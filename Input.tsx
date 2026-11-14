import LiquidGlass from "./LiquidGlass";

export default function Input({ type, placeholder, value, onChange, margin }: {
    type?: any;
    placeholder?: string;
    value?: string;
    onChange?: (e: any) => void;
    margin?: number;
}) {
    return (
        <LiquidGlass className={`px-2 py-0.5 h-10 w-full rounded-full flex justify-center items-center`}>
            <input
                className="w-full focus:outline-none focus:ring-0 text-white text-[12pt] font-semibold bg-red-500/1"
                placeholder={placeholder}
                onChange={onChange}
                value={value}
                type={type}
                style={{
                    margin
                }}
            />
        </LiquidGlass>
    );
}