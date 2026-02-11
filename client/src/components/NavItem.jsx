export default function NavItem({ children }) {
  return (
    <h2
      className="relative px-4 py-4 rounded-2xl font-bold cursor-pointer
             hover:bg-pink-200 hover:text-pink-600
             transition-colors duration-200 group" // 🔴 added: relative + group
    >
      {children}

      <span
        className="absolute left-1/2 bottom-2 h-[2px] bg-black
             w-0 -translate-x-1/2
             transition-all duration-300
             group-hover:w-[75%]"
      />
    </h2>
  );
}

#0f0147
#001d3d