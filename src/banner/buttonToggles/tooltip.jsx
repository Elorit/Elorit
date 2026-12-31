function Tooltip({ text, children }) {


  return (
    <div className="relative inline-block group">
      {children}
      
        <div role="tooltip" class="
            pointer-events-none absolute z-50 bg-black text-white text-xs rounded py-1 px-4 bottom-full 
    
            opacity-0 transition-opacity duration-150 left-1/2 -translate-x-1/2 mb-3 group-hover:opacity-100 group-focus-within:opacity-100"
        >
            {text}
            <svg class="absolute text-black h-2 w-full left-0 top-full" x="0px" y="0px" viewBox="0 0 255 255" xml:space="preserve"><polygon class="fill-current" points="0,0 127.5,127.5 255,0"/></svg>
        </div>
    </div>
  );
}

export default Tooltip

