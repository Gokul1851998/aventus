// src/components/sections/ProfileCard.tsx

interface ProfileCardProps {
  userName?: string;
  email?: string;
  role?: string;
  bio?: string;
}

const ProfileCard = ({ userName, email, role, bio }: ProfileCardProps) => {
  return (
    <section className=" mx-auto px-4 py-2">
      {/* Main Container - Replacing the Card component with a proper Tailwind structure */}
      <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#0f172a] shadow-2xl">
        
        {/* 1. Header / Cover Area */}
        <div className="h-20 w-full relative">
          <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-primary)] via-[var(--color-secondary)] to-[var(--color-primary)]" />
          {/* Subtle noise/texture overlay */}
          <div className="absolute inset-0 opacity-15 mix-blend-soft-light bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
          {/* Bottom curve mask for a more organic feel */}
          <div className="absolute bottom-0 w-full h-12 bg-gradient-to-t from-[#0f172a] to-transparent" />
        </div>

        {/* 2. Content Body */}
        <div className="relative px-8 pb-12">
          
          {/* Profile Header Row (Avatar + Name + Action) */}
          <div className="flex flex-col md:flex-row items-center md:items-end gap-6 -mt-16 mb-10">
            {/* Avatar Section */}
            <div className="relative group">
              <div className="absolute -inset-1.5 bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)] rounded-full blur-lg opacity-40 group-hover:opacity-100 transition duration-500"></div>
              <div className="relative w-15 h-15 rounded-full border-[6px] border-[#0f172a] bg-[#1e293b] flex items-center justify-center shadow-2xl">
                <span className="text-white text-6xl font-black select-none">
                  {userName?.charAt(0) || 'U'}
                </span>
              </div>
            </div>

            {/* Info Section */}
            <div className="flex-grow text-center md:text-left pb-2">
              <div className="inline-block px-3 py-1 rounded-md bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/20 mb-2">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--color-primary)] brightness-125">
                  {role || 'Member'}
                </span>
              </div>
              <h1 className="text-4xl font-black text-white tracking-tight">
                {userName || 'Guest User'}
              </h1>
              <p className="text-white/50 text-sm mt-1 font-medium">{email || 'hello@example.com'}</p>
            </div>

            {/* Action Section */}
            <div className="pb-2">
              <button className="px-8 py-3 bg-white text-black hover:bg-white/90 rounded-xl text-sm font-bold transition-all transform active:scale-95 shadow-lg shadow-white/5">
                Edit Profile
              </button>
            </div>
          </div>

          {/* 3. Detailed Info Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Bio Column */}
            <div className="lg:col-span-2 space-y-6">
              <div className="p-2 rounded-3xl bg-white/[0.03] border border-white/5">
                <h3 className="text-xs font-black uppercase tracking-[0.3em] text-white/30 mb-4">
                  Biography
                </h3>
                <p className="text-white/80 leading-relaxed text-lg font-medium">
                  {bio || "This user is a mysterious soul who prefers to let their work speak for them."}
                </p>
              </div>

              {/* Badges/Interests Placeholder */}
              <div className="flex flex-wrap gap-2">
                {['React', 'UI Design', 'Node.js', 'Typescript'].map((tag) => (
                  <span key={tag} className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-xs font-bold text-white/60">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Stats Sidebar */}
            <div className="lg:col-span-1 p-2 rounded-3xl bg-gradient-to-b from-white/[0.05] to-transparent border border-white/5 flex flex-col justify-between">
              <div className="space-y-6">
                <div>
                  <p className="text-3xl font-black text-white">1,284</p>
                  <p className="text-[10px] uppercase font-bold text-white/30 tracking-widest">Followers</p>
                </div>
                <div>
                  <p className="text-3xl font-black text-white">42</p>
                  <p className="text-[10px] uppercase font-bold text-white/30 tracking-widest">Repositories</p>
                </div>
                <div>
                  <p className="text-3xl font-black text-white">890</p>
                  <p className="text-[10px] uppercase font-bold text-white/30 tracking-widest">Contributions</p>
                </div>
              </div>
              
              <button className="w-full mt-8 py-3 border border-white/10 hover:bg-white/5 rounded-xl text-xs font-black text-white uppercase tracking-widest transition-colors">
                View Activity
              </button>
            </div>

          </div>
        </div>

        {/* Subtle decorative elements for that "Proper" look */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--color-secondary)]/10 blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-[var(--color-primary)]/10 blur-[100px] pointer-events-none" />
      </div>
    </section>
  );
};

export default ProfileCard;