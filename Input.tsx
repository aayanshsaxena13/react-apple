export default function Input({ type, placeholder, value, onChange, margin }: {
    type?: any;
    placeholder?: string;
    value?: string;
    onChange?: (e: any) => void;
    margin?: number;
}) {
    return (
        <>
            <input style={{
                margin: `${margin ?? 0 * 4}px`,
            }} className="text-white w-full border-2 h-fit border-slate-500/40 px-2 py-px rounded-xl ring-blue-500 transition-all duration-300 ease-in-out outline-0 focus:ring-3 text-[12pt] text-medium" type={type} placeholder={placeholder} value={value} onChange={onChange} />
        </>
    );
}