export default function LavenderWivesWebsite() {
  const profiles = [
    { name: "Amara", age: 27, vibe: "Elegant • Family-minded • Romantic", city: "Atlanta, GA" },
    { name: "Celeste", age: 31, vibe: "Soft life • Loyal • Ambitious", city: "Dallas, TX" },
    { name: "Nyla", age: 25, vibe: "Feminine • Faithful • Nurturing", city: "Miami, FL" },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-lavender-100 via-pink-100 to-purple-200 text-gray-900">
      <nav className="px-6 py-5 bg-white/60 backdrop-blur-xl sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="text-3xl font-black text-purple-800 tracking-wide">Lavender Wives</div>
          <div className="hidden md:flex gap-8 text-sm font-semibold text-purple-900">
            <a>Home</a>
            <a>Members</a>
            <a>How It Works</a>
            <a>Pricing</a>
          </div>
          <button className="rounded-full bg-pink-600 text-white px-6 py-3 font-bold shadow-lg">Join Now</button>
        </div>
      </nav>

      <section className="px-6 py-20 bg-gradient-to-r from-purple-200 via-pink-200 to-rose-200">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-pink-700 font-bold uppercase tracking-widest">Luxury Matchmaking</p>
            <h1 className="mt-5 text-6xl md:text-7xl font-black text-purple-950 leading-tight">
              Find Your
              <span className="block text-pink-600">Lavender Wife</span>
            </h1>
            <p className="mt-6 text-xl text-purple-950/75 leading-relaxed">
              A soft luxury dating experience for men seeking feminine, elegant, relationship-minded women.
            </p>
            <div className="mt-10 flex gap-4 flex-wrap">
              <button className="rounded-2xl bg-pink-600 hover:bg-pink-700 px-8 py-4 text-white font-bold shadow-xl">Create Profile</button>
              <button className="rounded-2xl bg-white/70 px-8 py-4 text-purple-800 font-bold shadow-xl">View Matches</button>
            </div>
          </div>
          <div className="bg-white/60 rounded-[40px] p-6 shadow-2xl border border-white/70">
            <div className="rounded-[32px] bg-gradient-to-br from-pink-300 to-purple-400 h-[460px] flex items-center justify-center text-white text-center p-10">
              <div>
                <div className="text-7xl">💍</div>
                <h2 className="mt-6 text-4xl font-black">Lavender Wives</h2>
                <p className="mt-3 text-lg">Find Your Dream Wife</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-5xl font-black text-purple-950">Inside The Member Area</h2>
            <p className="mt-4 text-lg text-purple-900/70">This is what users would see after joining.</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 bg-white/70 rounded-[36px] p-8 shadow-2xl border border-white">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-3xl font-black text-purple-900">Featured Matches</h3>
                <button className="rounded-full bg-purple-100 text-purple-700 px-5 py-2 font-bold">Filter</button>
              </div>
              <div className="grid md:grid-cols-3 gap-6">
                {profiles.map((profile) => (
                  <div key={profile.name} className="rounded-3xl bg-gradient-to-br from-pink-100 to-purple-100 p-5 shadow-lg">
                    <div className="h-44 rounded-2xl bg-gradient-to-br from-pink-300 to-purple-300 flex items-center justify-center text-6xl">👑</div>
                    <h4 className="mt-5 text-2xl font-black text-purple-950">{profile.name}, {profile.age}</h4>
                    <p className="mt-2 text-sm text-purple-900/75">{profile.vibe}</p>
                    <p className="mt-2 text-sm font-semibold text-pink-700">{profile.city}</p>
                    <button className="mt-5 w-full rounded-xl bg-pink-600 text-white py-3 font-bold">View Profile</button>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white/70 rounded-[36px] p-8 shadow-2xl border border-white">
              <h3 className="text-3xl font-black text-purple-900">Your Dashboard</h3>
              <div className="mt-8 space-y-5">
                <div className="rounded-2xl bg-pink-100 p-5">
                  <p className="text-sm text-pink-700 font-bold">New Matches</p>
                  <p className="text-4xl font-black text-purple-950">12</p>
                </div>
                <div className="rounded-2xl bg-purple-100 p-5">
                  <p className="text-sm text-purple-700 font-bold">Messages</p>
                  <p className="text-4xl font-black text-purple-950">7</p>
                </div>
                <div className="rounded-2xl bg-rose-100 p-5">
                  <p className="text-sm text-rose-700 font-bold">Profile Strength</p>
                  <p className="text-4xl font-black text-purple-950">89%</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 bg-gradient-to-r from-pink-300 via-purple-300 to-fuchsia-300">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8 text-center">
          <div className="bg-white/40 backdrop-blur-xl rounded-3xl p-8 shadow-xl">
            <h3 className="text-3xl font-black text-purple-950">Basic</h3>
            <p className="mt-4 text-purple-900">Create a profile and browse limited matches.</p>
            <p className="mt-6 text-4xl font-black text-pink-700">$19/mo</p>
          </div>
          <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border-4 border-pink-400 scale-105">
            <h3 className="text-3xl font-black text-purple-950">Premium</h3>
            <p className="mt-4 text-purple-900">Message members and unlock featured matches.</p>
            <p className="mt-6 text-4xl font-black text-pink-700">$49/mo</p>
          </div>
          <div className="bg-white/40 backdrop-blur-xl rounded-3xl p-8 shadow-xl">
            <h3 className="text-3xl font-black text-purple-950">Elite</h3>
            <p className="mt-4 text-purple-900">VIP matchmaking and private introductions.</p>
            <p className="mt-6 text-4xl font-black text-pink-700">$99/mo</p>
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="max-w-5xl mx-auto bg-white/70 rounded-[40px] p-10 shadow-2xl border border-white">
          <h2 className="text-5xl font-black text-center text-purple-950">Create Your Profile</h2>
          <div className="mt-10 grid md:grid-cols-2 gap-5">
            <input className="rounded-2xl p-4 bg-pink-50 border border-pink-200" placeholder="Full Name" />
            <input className="rounded-2xl p-4 bg-pink-50 border border-pink-200" placeholder="Email Address" />
            <input className="rounded-2xl p-4 bg-pink-50 border border-pink-200" placeholder="City / State" />
            <input className="rounded-2xl p-4 bg-pink-50 border border-pink-200" placeholder="Relationship Goal" />
          </div>
          <textarea className="mt-5 w-full rounded-2xl p-4 bg-pink-50 border border-pink-200" rows="5" placeholder="Tell us what kind of wife or relationship you are looking for..."></textarea>
          <button className="mt-6 w-full rounded-2xl bg-pink-600 text-white py-5 text-xl font-black shadow-xl">Submit Application</button>
        </div>
      </section>
    </div>
  )
}
