export default function MixedMediaCollageAnimator() {
  return (
    <div className="min-h-screen bg-neutral-950 text-white p-8 font-sans">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-8">
        <aside className="bg-neutral-900 border border-neutral-800 rounded-3xl p-6 shadow-2xl">
          <h1 className="text-3xl font-black tracking-tight mb-2">
            Mixed Media Text Animator
          </h1>

          <p className="text-sm text-neutral-400 mb-6 leading-relaxed">
            Upload images containing letters. The app will detect probable
            letters, slice them into collage fragments, and animate them into
            stylized motion typography.
          </p>

          <div className="space-y-6">
            <section>
              <label className="text-sm font-semibold block mb-2">
                Upload Letter Images
              </label>

              <div className="border-2 border-dashed border-neutral-700 rounded-2xl p-6 text-center bg-neutral-950/60 hover:border-neutral-500 transition">
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  className="w-full text-sm text-neutral-300"
                />

                <p className="mt-4 text-xs text-neutral-500 leading-relaxed">
                  Upload magazine scans, handwritten notes, screenshots,
                  packaging, posters, graffiti photos, or random collage images.
                </p>
              </div>
            </section>

            <section>
              <label className="text-sm font-semibold block mb-2">
                Word / Phrase
              </label>

              <input
                placeholder="TYPE SOMETHING STRANGE"
                className="w-full bg-neutral-950 border border-neutral-700 rounded-xl px-4 py-3 outline-none focus:border-white transition"
              />

              <div className="mt-3 bg-red-950/60 border border-red-700 rounded-xl p-3 text-sm text-red-300 leading-relaxed">
                Missing letters detected: Q, X, Z.
                <br />
                Your collage pile has failed to provide these fragile little
                symbols.
              </div>
            </section>

            <section>
              <label className="text-sm font-semibold block mb-3">
                Animation Type
              </label>

              <select className="w-full bg-neutral-950 border border-neutral-700 rounded-xl px-4 py-3">
                <option>Drop Down</option>
                <option>Fly Up</option>
                <option>Pop Out</option>
                <option>Slide Left</option>
                <option>Slide Right</option>
              </select>
            </section>

            <section className="space-y-5">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Letter Spacing</span>
                  <span className="text-neutral-400">34</span>
                </div>
                <input type="range" className="w-full" />
              </div>

              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Curve Arc</span>
                  <span className="text-neutral-400">18</span>
                </div>
                <input type="range" className="w-full" />
              </div>

              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Letter Rotation</span>
                  <span className="text-neutral-400">12°</span>
                </div>
                <input type="range" className="w-full" />
              </div>

              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Letter Size</span>
                  <span className="text-neutral-400">88</span>
                </div>
                <input type="range" className="w-full" />
              </div>
            </section>

            <section>
              <label className="text-sm font-semibold block mb-3">
                Motion Curve
              </label>

              <select className="w-full bg-neutral-950 border border-neutral-700 rounded-xl px-4 py-3">
                <option>Linear</option>
                <option>Ease In</option>
                <option>Ease Out</option>
                <option>In Out</option>
                <option>Out In</option>
                <option>Out Back</option>
                <option>Back Out</option>
              </select>
            </section>

            <section className="space-y-5">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Animation Length</span>
                  <span className="text-neutral-400">5.2s</span>
                </div>
                <input type="range" min="3" max="7" className="w-full" />
              </div>

              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Style Swap Frequency</span>
                  <span className="text-neutral-400">0.7s</span>
                </div>
                <input type="range" className="w-full" />
              </div>
            </section>

            <button className="w-full bg-white text-black font-black rounded-2xl py-4 text-sm tracking-wide hover:scale-[1.01] transition">
              GENERATE COLLAGE ANIMATION
            </button>

            <button className="w-full border border-neutral-700 text-white rounded-2xl py-4 text-sm tracking-wide hover:bg-neutral-800 transition">
              DOWNLOAD TRANSPARENT EXPORT
            </button>
          </div>
        </aside>

        <main className="bg-neutral-900 border border-neutral-800 rounded-3xl p-8 relative overflow-hidden min-h-[820px]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_50%)]" />

          <div className="relative z-10">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl font-bold">Live Preview</h2>
                <p className="text-sm text-neutral-500 mt-1">
                  Transparent mixed-media animation output preview.
                </p>
              </div>

              <div className="flex gap-3">
                <button className="px-4 py-2 rounded-xl bg-neutral-800 hover:bg-neutral-700 transition text-sm">
                  Randomize
                </button>

                <button className="px-4 py-2 rounded-xl bg-neutral-800 hover:bg-neutral-700 transition text-sm">
                  Clear Assets
                </button>
              </div>
            </div>

            <div className="relative h-[620px] rounded-3xl border border-neutral-800 bg-neutral-950 overflow-hidden flex items-center justify-center">
              <div className="absolute inset-0 opacity-20 bg-[linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:36px_36px]" />

              <div className="relative flex items-center gap-6">
                <div className="w-28 h-36 bg-yellow-100 text-black flex items-center justify-center text-6xl font-black rotate-[-7deg] rounded-sm shadow-2xl border border-black/20 translate-y-[-30px] animate-bounce">
                  F
                </div>

                <div className="w-28 h-36 bg-pink-200 text-black flex items-center justify-center text-6xl font-black rotate-[4deg] rounded-sm shadow-2xl border border-black/20 translate-y-[10px] scale-110">
                  O
                </div>

                <div className="w-28 h-36 bg-blue-200 text-black flex items-center justify-center text-6xl font-black rotate-[-2deg] rounded-sm shadow-2xl border border-black/20 translate-y-[-15px]">
                  L
                </div>

                <div className="w-28 h-36 bg-green-200 text-black flex items-center justify-center text-6xl font-black rotate-[6deg] rounded-sm shadow-2xl border border-black/20 translate-y-[20px]">
                  L
                </div>

                <div className="w-28 h-36 bg-orange-200 text-black flex items-center justify-center text-6xl font-black rotate-[-9deg] rounded-sm shadow-2xl border border-black/20 translate-y-[-8px] scale-95">
                  O
                </div>

                <div className="w-28 h-36 bg-purple-200 text-black flex items-center justify-center text-6xl font-black rotate-[3deg] rounded-sm shadow-2xl border border-black/20 translate-y-[26px]">
                  W
                </div>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-neutral-950 border border-neutral-800 rounded-2xl p-4">
                <div className="text-sm text-neutral-400 mb-1">
                  Extracted Letters
                </div>
                <div className="text-3xl font-black">183</div>
              </div>

              <div className="bg-neutral-950 border border-neutral-800 rounded-2xl p-4">
                <div className="text-sm text-neutral-400 mb-1">
                  Active Variants
                </div>
                <div className="text-3xl font-black">49</div>
              </div>

              <div className="bg-neutral-950 border border-neutral-800 rounded-2xl p-4">
                <div className="text-sm text-neutral-400 mb-1">
                  Motion FPS
                </div>
                <div className="text-3xl font-black">60</div>
              </div>

              <div className="bg-neutral-950 border border-neutral-800 rounded-2xl p-4">
                <div className="text-sm text-neutral-400 mb-1">
                  Export Format
                </div>
                <div className="text-3xl font-black">WEBM</div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
