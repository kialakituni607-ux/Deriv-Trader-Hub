export default function Charts() {
  return (
    <div className="w-full h-[calc(100vh-8rem)] flex flex-col">
      <div className="px-4 py-3 border-b border-white/5 bg-background flex items-center justify-between">
        <h2 className="text-lg font-display font-medium text-white">Advanced Charts</h2>
        <div className="flex gap-2">
          <span className="text-xs bg-accent/20 text-accent px-2 py-1 rounded border border-accent/30">SmartCharts</span>
        </div>
      </div>
      <div className="flex-1 w-full bg-black relative">
        <iframe 
          src="https://charts.deriv.com/deriv" 
          className="absolute inset-0 w-full h-full border-0"
          title="Deriv Charts"
        />
      </div>
    </div>
  );
}
