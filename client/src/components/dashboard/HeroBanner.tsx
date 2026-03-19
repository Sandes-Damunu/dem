// ============================================================
// client/src/components/dashboard/HeroBanner.tsx
// Hero section — matches GitHub screenshot exactly:
//   light cyan/teal gradient background, bold heading,
//   info chips, floating mascot on the right
// Replace emoji with actual 3D Mochi Unity/Blender avatar
// ============================================================

const HeroBanner = () => (
  <div className="relative mb-6 flex min-h-[190px] items-end justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-cyan-100 via-cyan-50 to-teal-50 px-9 pb-0 pt-7 shadow-md animate-fade-up">

    {/* Decorative radial glow */}
    <div className="pointer-events-none absolute -left-5 -top-5 h-52 w-52 rounded-full bg-cyan-200/30 blur-2xl" />

    {/* Text content */}
    <div className="relative z-10 pb-7">

      {/* AI badge pill */}
      <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-white/80 bg-white/60 px-3 py-1 text-[11px] font-bold text-teal-700 backdrop-blur-sm">
        🤖 AI Teaching Assistant
      </span>

      {/* Main heading */}
      <h1 className="mb-1.5 text-3xl font-black leading-tight text-teal-700">
        I'm Mochi, your AI<br />teaching assistant!
      </h1>
      <p className="text-sm font-medium text-cyan-600">I'm here to help you 🌟</p>

      {/* Info chips */}
      <div className="mt-3.5 flex flex-wrap gap-2">
        <span className="flex items-center gap-1.5 rounded-full border border-white/80 bg-white/60 px-3 py-1 text-[11px] font-bold text-teal-700 backdrop-blur-sm">
          👨‍👧 Kindergarten A · 20 Students
        </span>
        <span className="flex items-center gap-1.5 rounded-full border border-white/80 bg-white/60 px-3 py-1 text-[11px] font-bold text-teal-700 backdrop-blur-sm">
          📅 Ages 4–5 · Week 12
        </span>
      </div>
    </div>

    {/* Mascot — replace with <img src="/mochi-3d.png" /> */}
    <div className="relative z-10 flex-shrink-0 animate-float pb-1 text-[96px] leading-none">
      🐱
    </div>

  </div>
);

export default HeroBanner;
