export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-black text-white relative overflow-hidden">
      {/* Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-900/20 rounded-full blur-[120px]" />

      <div className="relative z-10 text-center space-y-6">
        <h1 className="text-6xl md:text-8xl font-bold tracking-tighter bg-gradient-to-b from-white to-white/40 bg-clip-text text-transparent">
          DENRYU TCG
        </h1>

        <p className="text-zinc-500 tracking-[0.2em] text-sm uppercase">
          System Initialized
        </p>

        <div className="flex items-center justify-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <div className="inline-block px-4 py-1.5 border border-zinc-900 rounded-full bg-zinc-900/50 backdrop-blur-md text-xs text-zinc-600 font-mono">
            v1.0.0 • Next.js 16 • Shopify Headless
          </div>
        </div>
      </div>
    </main>
  );
}
