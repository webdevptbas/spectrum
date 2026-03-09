export function ChromaFlex({ className }) {
  return (
    <span
      className={`flex px-3 py-1 text-[10px] sm:text-[14px] rounded-[10px] font-[600px] text-white justify-center items-center ${className}`}
      style={{
        background: "var(--gradient-chroma)",
      }}
    >
      ChromaFlex
    </span>
  );
}

export function NewColor({ className }) {
  return (
    <span
      className={`flex px-3 py-1 text-[8px] sm:text-[14px] rounded-[10px] font-[600px] text-black justify-center items-center border-1 border-primary-333 ${className}`}
      style={{
        background: "#ffffff",
      }}
    >
      New Color!
    </span>
  );
}

export function ChromaFlexForIcon({ children }) {
  return (
    <div
      className="relative inline-flex rounded-full p-[2px] w-fit" // p-[2px] = border thickness
      style={{ background: "var(--gradient-chroma)" }}
    >
      <div className="rounded-full bg-white p-2 flex items-center justify-center">
        {children}
      </div>
    </div>
  );
}
