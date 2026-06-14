const crafts = ['Skin Fades', 'Tapers', 'Beard Sculpt', 'Line-ups', 'Hot Towel Shaves', "Kids' Cuts", 'Hair Designs']

export default function CraftStrip() {
  return (
    <div className="border-y border-line/10 bg-surface/30">
      <div className="container flex flex-wrap items-center justify-center gap-x-6 gap-y-2 py-5">
        {crafts.map((c, i) => (
          <div key={c} className="flex items-center gap-6">
            {i > 0 && <span aria-hidden className="h-1 w-1 rounded-full bg-brass/60" />}
            <span className="font-display text-xs font-medium uppercase tracking-widee text-ink-muted sm:text-sm">
              {c}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
