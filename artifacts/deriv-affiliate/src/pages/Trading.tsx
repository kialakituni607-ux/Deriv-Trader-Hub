export default function Trading() {
  return (
    <div className="w-full h-[calc(100vh-8rem)] flex flex-col">
      <div className="px-4 py-3 border-b border-white/5 bg-background flex items-center justify-between">
        <h2 className="text-lg font-display font-medium text-white">Manual Trading</h2>
        <div className="flex gap-2">
          <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded border border-primary/30">DTrader Connected</span>
        </div>
      </div>
      <div className="flex-1 w-full bg-black relative">
        <iframe 
          src="https://trade.deriv.com" 
          className="absolute inset-0 w-full h-full border-0"
          title="Deriv Trading Widget"
          sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
        />
      </div>
    </div>
  );
}
