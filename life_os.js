import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home,
  Globe2,
  UserCircle2,
  Clock3,
  Rocket,
  MessageSquare,
  MapPin,
  Sparkles,
  CalendarDays,
  Sun,
  Moon,
  Search,
  Mic2,
  PlayCircle,
  PauseCircle,
  Brain,
  Heart,
  ShieldCheck,
  Coins,
} from "lucide-react";

// --- Helper UI Components ---
function TabButton({ icon: Icon, label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 px-4 py-2 rounded-2xl transition-all border ${
        active
          ? "bg-indigo-600 text-white border-indigo-500 shadow-lg shadow-indigo-500/30"
          : "bg-white/5 text-white/80 border-white/10 hover:bg-white/10"
      }`}
    >
      <Icon size={18} />
      <span className="text-sm font-medium">{label}</span>
    </button>
  );
}

function Pill({ children }) {
  return (
    <span className="px-2.5 py-1 rounded-full text-xs bg-white/10 text-white/80 border border-white/10">
      {children}
    </span>
  );
}

function Section({ title, right, children }) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-3xl p-5 md:p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-white/90 font-semibold tracking-wide">{title}</h3>
        {right}
      </div>
      {children}
    </div>
  );
}

const moods = [
  { key: "fire", label: "Hype", emoji: "🔥" },
  { key: "cool", label: "Chill", emoji: "😎" },
  { key: "sad", label: "Tender", emoji: "🥲" },
  { key: "mind", label: "Mindblown", emoji: "🤯" },
  { key: "love", label: "Love", emoji: "❤️" },
];

const demoPlaces = [
  {
    id: "tokyo-night",
    title: "Tokyo Nightlife",
    desc: "Neon alleys • lo-fi beats • ramen hunts",
    tag: "Vibe",
  },
  { id: "goa-sunset", title: "Goa Sunset", desc: "Waves • guitars • chai time", tag: "Place" },
  { id: "nyc-hustle", title: "NYC Hustle", desc: "Skyscrapers • coffee • subway", tag: "City" },
  {
    id: "mumbai-monsoon",
    title: "Mumbai Monsoon",
    desc: "Rainy lanes • vada pav • local trains",
    tag: "Season",
  },
];

const mockChats = [
  { id: 1, from: "Aarav", text: "Game night at 8?", time: "2m" },
  { id: 2, from: "Diya", text: "Send that Goa pic!", time: "8m" },
  { id: 3, from: "Boss", text: "Deck by EOD pls.", time: "21m" },
];

const tasks = [
  { id: 1, text: "Standup @ 10:30", done: false },
  { id: 2, text: "Design LIFE OS avatar", done: true },
  { id: 3, text: "Call mom", done: false },
];

const memories = [
  { id: "mem1", title: "Beach Laughs", date: "2025-08-22" },
  { id: "mem2", title: "Hackathon Night", date: "2025-08-10" },
  { id: "mem3", title: "Mountain Sunrise", date: "2025-07-12" },
];

function GradientCard({ icon: Icon, title, desc, onClick }) {
  return (
    <button
      onClick={onClick}
      className="group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-indigo-600/30 via-fuchsia-500/20 to-cyan-500/20 p-5 md:p-6 text-left hover:scale-[1.01] transition-transform"
    >
      <div className="absolute -top-16 -right-16 w-40 h-40 rounded-full bg-white/10 blur-3xl" />
      <div className="flex items-start gap-4">
        <div className="p-3 rounded-2xl bg-white/10 border border-white/10">
          <Icon className="text-white" />
        </div>
        <div>
          <div className="text-white font-semibold text-lg">{title}</div>
          <p className="text-white/70 text-sm mt-1 max-w-prose">{desc}</p>
        </div>
      </div>
    </button>
  );
}

// --- Main App ---
export default function LifeOSApp() {
  const [mode, setMode] = useState("Fun"); // Work | Fun | Private
  const [activeTab, setActiveTab] = useState("home"); // home | world | twin | time
  const [dark, setDark] = useState(true);
  const [selectedMood, setSelectedMood] = useState(moods[0]);
  const [aiSpeaking, setAiSpeaking] = useState(false);
  const [search, setSearch] = useState("");

  const filteredPlaces = useMemo(() => {
    if (!search.trim()) return demoPlaces;
    return demoPlaces.filter((p) =>
      (p.title + p.desc + p.tag).toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  return (
    <div className={`${dark ? "bg-[#0b0b12]" : "bg-slate-50"} min-h-screen w-full font-[system-ui]`}> 
      <div className="mx-auto max-w-5xl px-4 md:px-6 py-6 md:py-10">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <motion.div
              initial={{ scale: 0.9, rotate: -8 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 120 }}
              className="size-10 rounded-2xl bg-gradient-to-br from-indigo-500 to-fuchsia-500 grid place-items-center"
            >
              <Sparkles className="text-white" size={22} />
            </motion.div>
            <div className="">
              <h1 className="text-white text-xl md:text-2xl font-semibold tracking-wide">
                LIFE OS
              </h1>
              <div className="text-white/60 text-xs md:text-sm">One app. Every mode of you.</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Pill>Mode</Pill>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-1 flex">
              {["Work", "Fun", "Private"].map((m) => (
                <button
                  key={m}
                  onClick={() => setMode(m)}
                  className={`px-3 py-1 rounded-xl text-sm transition-all ${
                    mode === m
                      ? "bg-indigo-600 text-white"
                      : "text-white/70 hover:bg-white/10"
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
            <button
              onClick={() => setDark((d) => !d)}
              className="ml-2 p-2 rounded-xl bg-white/5 border border-white/10 text-white hover:bg-white/10"
              title="Toggle theme"
            >
              {dark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
        </div>

        {/* Greeting / Snapshot */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 md:mt-8 grid md:grid-cols-3 gap-4"
        >
          <div className="md:col-span-2">
            <Section
              title={`Good ${getTimeOfDay()}, Chandu`}
              right={<Pill>{mode} Mode</Pill>}
            >
              <div className="grid sm:grid-cols-3 gap-3">
                <GradientCard
                  icon={MessageSquare}
                  title="Messages"
                  desc={`${mockChats.length} waiting • AI can auto-reply in your tone`}
                  onClick={() => setActiveTab("twin")}
                />
                <GradientCard
                  icon={Globe2}
                  title="Explore World-Feed"
                  desc="Follow places & vibes, not just people"
                  onClick={() => setActiveTab("world")}
                />
                <GradientCard
                  icon={Clock3}
                  title="Create Memory Capsule"
                  desc="Auto-save today's highlights privately"
                  onClick={() => setActiveTab("time")}
                />
              </div>
            </Section>
          </div>
          <div>
            <Section title="Today">
              <div className="space-y-3">
                <Row icon={CalendarDays} text="2 meetings • 1 birthday • clear weather" />
                <Row icon={ShieldCheck} text="Privacy: ON • End-to-end encrypted" />
                <Row icon={Coins} text="Life Credits: 128 (keep streak!)" />
              </div>
            </Section>
          </div>
        </motion.div>

        {/* Tabs */}
        <div className="mt-6 flex items-center gap-2">
          <TabButton icon={Home} label="Home" active={activeTab === "home"} onClick={() => setActiveTab("home")} />
          <TabButton icon={Globe2} label="World-Feed" active={activeTab === "world"} onClick={() => setActiveTab("world")} />
          <TabButton icon={UserCircle2} label="AI Twin" active={activeTab === "twin"} onClick={() => setActiveTab("twin")} />
          <TabButton icon={Clock3} label="Time Travel" active={activeTab === "time"} onClick={() => setActiveTab("time")} />
        </div>

        <div className="mt-4">
          <AnimatePresence mode="wait">
            {activeTab === "home" && (
              <motion.div key="home" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="grid md:grid-cols-3 gap-4">
                <Section title="Quick Chats" right={<Pill>Smart Reply</Pill>}>
                  <div className="space-y-2">
                    {mockChats.map((c) => (
                      <div key={c.id} className="flex items-center justify-between bg-white/5 border border-white/10 rounded-2xl p-3">
                        <div>
                          <div className="text-white font-medium">{c.from}</div>
                          <div className="text-white/60 text-sm">{c.text}</div>
                        </div>
                        <button className="text-xs px-3 py-1 rounded-xl bg-indigo-600 text-white hover:brightness-110">
                          AI Reply
                        </button>
                      </div>
                    ))}
                  </div>
                </Section>

                <Section title="Today Tasks" right={<Pill>Auto-plan</Pill>}>
                  <ul className="space-y-2">
                    {tasks.map((t) => (
                      <li key={t.id} className="flex items-center gap-3">
                        <input type="checkbox" defaultChecked={t.done} className="accent-indigo-500" />
                        <span className={`text-sm ${t.done ? "text-white/50 line-through" : "text-white/80"}`}>
                          {t.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                </Section>

                <Section title="Mood Mixer" right={<Pill>Emotion → Message</Pill>}>
                  <div className="flex flex-wrap gap-2">
                    {moods.map((m) => (
                      <button
                        key={m.key}
                        onClick={() => setSelectedMood(m)}
                        className={`px-3 py-2 rounded-2xl border text-sm ${
                          selectedMood.key === m.key
                            ? "bg-pink-600 text-white border-pink-500"
                            : "bg-white/5 text-white/80 border-white/10 hover:bg-white/10"
                        }`}
                      >
                        <span className="mr-1">{m.emoji}</span>
                        {m.label}
                      </button>
                    ))}
                  </div>
                  <div className="mt-3 text-white/80 text-sm">
                    Suggested message: <span className="text-white font-medium">{suggestMessage(selectedMood)}</span>
                  </div>
                </Section>
              </motion.div>
            )}

            {activeTab === "world" && (
              <motion.div key="world" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
                <Section
                  title="World-Feed"
                  right={
                    <div className="flex items-center gap-2">
                      <div className="relative">
                        <Search className="absolute left-3 top-2.5 text-white/40" size={16} />
                        <input
                          value={search}
                          onChange={(e) => setSearch(e.target.value)}
                          placeholder="Search places, vibes..."
                          className="pl-8 pr-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white/80 placeholder:text-white/40 outline-none"
                        />
                      </div>
                      <Pill>Following 42</Pill>
                    </div>
                  }
                >
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filteredPlaces.map((p) => (
                      <motion.div
                        key={p.id}
                        whileHover={{ y: -3 }}
                        className="rounded-3xl p-4 border border-white/10 bg-gradient-to-br from-cyan-500/20 via-indigo-500/20 to-fuchsia-500/20"
                      >
                        <div className="flex items-center justify-between">
                          <div className="text-white/70 text-xs flex items-center gap-1">
                            <MapPin size={14} /> {p.tag}
                          </div>
                          <Pill>Live</Pill>
                        </div>
                        <div className="text-white font-semibold mt-2">{p.title}</div>
                        <div className="text-white/70 text-sm">{p.desc}</div>
                        <div className="mt-3 flex items-center gap-2">
                          <button className="px-3 py-1.5 rounded-xl bg-white/10 text-white/80 border border-white/10">
                            View Stories
                          </button>
                          <button className="px-3 py-1.5 rounded-xl bg-indigo-600 text-white">
                            Follow
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </Section>
              </motion.div>
            )}

            {activeTab === "twin" && (
              <motion.div key="twin" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="grid md:grid-cols-3 gap-4">
                <Section
                  title="Your AI Twin"
                  right={<Pill>Persona: Playful</Pill>}
                >
                  <div className="flex items-center gap-3">
                    <div className="size-14 rounded-2xl bg-gradient-to-br from-fuchsia-500 to-indigo-500 grid place-items-center">
                      <Brain className="text-white" />
                    </div>
                    <div className="text-white/80 text-sm">
                      I can answer messages, plan your day, and create posts in your style.
                    </div>
                  </div>
                  <div className="mt-4 flex items-center gap-2">
                    <button className="px-3 py-2 rounded-xl bg-indigo-600 text-white flex items-center gap-2">
                      <MessageSquare size={16} /> Auto-Reply
                    </button>
                    <button
                      onClick={() => setAiSpeaking((s) => !s)}
                      className="px-3 py-2 rounded-xl bg-white/10 text-white/80 border border-white/10 flex items-center gap-2"
                    >
                      {aiSpeaking ? <PauseCircle size={16} /> : <PlayCircle size={16} />}
                      {aiSpeaking ? "Stop Briefing" : "Daily Briefing"}
                    </button>
                    <button className="px-3 py-2 rounded-xl bg-white/10 text-white/80 border border-white/10 flex items-center gap-2">
                      <Mic2 size={16} /> Voice
                    </button>
                  </div>
                  <div className="mt-4 bg-white/5 border border-white/10 rounded-2xl p-4">
                    <div className="text-white/70 text-xs mb-2">Preview</div>
                    <div className="text-white/90 text-sm">
                      “Good {getTimeOfDay()}! I scheduled focus blocks, drafted 2 replies, and
                      found 3 spots you might love in {mode} mode.”
                    </div>
                  </div>
                </Section>

                <Section title="Smart Inbox" right={<Pill>3 new</Pill>}>
                  <div className="space-y-2">
                    {mockChats.map((c) => (
                      <div key={c.id} className="flex items-center justify-between bg-white/5 border border-white/10 rounded-2xl p-3">
                        <div>
                          <div className="text-white font-medium">{c.from}</div>
                          <div className="text-white/60 text-sm">{c.text}</div>
                        </div>
                        <div className="flex items-center gap-2">
                          <button className="px-2.5 py-1 rounded-xl bg-white/10 text-white/80 border border-white/10 text-xs">Write</button>
                          <button className="px-2.5 py-1 rounded-xl bg-indigo-600 text-white text-xs">AI Send</button>
                        </div>
                      </div>
                    ))}
                  </div>
                </Section>

                <Section title="Vibe Tools" right={<Pill>Express</Pill>}>
                  <div className="flex flex-wrap gap-2">
                    {moods.map((m) => (
                      <button key={m.key} className="px-3 py-2 rounded-2xl bg-white/5 text-white/80 border border-white/10">
                        {m.emoji} {m.label}
                      </button>
                    ))}
                  </div>
                  <div className="mt-3 text-white/70 text-sm">
                    Twin will translate your vibe into memes, texts & short clips.
                  </div>
                </Section>
              </motion.div>
            )}

            {activeTab === "time" && (
              <motion.div key="time" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="grid md:grid-cols-3 gap-4">
                <Section title="Memory Capsule" right={<Pill>Private</Pill>}>
                  <div className="text-white/70 text-sm mb-3">
                    LIFE OS captures highlights. You control what stays.
                  </div>
                  <div className="space-y-2">
                    {memories.map((m) => (
                      <div key={m.id} className="flex items-center justify-between bg-white/5 border border-white/10 rounded-2xl p-3">
                        <div>
                          <div className="text-white font-medium">{m.title}</div>
                          <div className="text-white/50 text-xs">{m.date}</div>
                        </div>
                        <button className="px-3 py-1.5 rounded-xl bg-white/10 text-white/80 border border-white/10 text-xs">
                          Replay Day
                        </button>
                      </div>
                    ))}
                  </div>
                </Section>

                <Section title="Life Graph" right={<Pill>Insights</Pill>}>
                  <div className="text-white/70 text-sm">
                    Balance: <span className="text-white">72</span> • Focus <span className="text-white">High</span> • Social <span className="text-white">Medium</span>
                  </div>
                  <div className="mt-3 grid grid-cols-3 gap-3">
                    {["Work", "Rest", "Play"].map((k) => (
                      <div key={k} className="rounded-2xl border border-white/10 bg-white/5 p-3 text-center">
                        <div className="text-white/60 text-xs">{k}</div>
                        <div className="text-white font-semibold text-xl">{Math.floor(Math.random()*9)+1}h</div>
                      </div>
                    ))}
                  </div>
                </Section>

                <Section title="Life Credits" right={<Pill>Earn</Pill>}>
                  <div className="text-white text-3xl font-bold">128</div>
                  <div className="text-white/60 text-sm">Streak: 5 days</div>
                  <div className="mt-3 flex items-center gap-2">
                    <button className="px-3 py-2 rounded-xl bg-indigo-600 text-white flex items-center gap-2">
                      <Rocket size={16} /> Boost Habits
                    </button>
                    <button className="px-3 py-2 rounded-xl bg-white/10 text-white/80 border border-white/10">
                      Redeem
                    </button>
                  </div>
                </Section>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer Nav */}
        <div className="sticky bottom-4 mt-8">
          <nav className="mx-auto max-w-md bg-white/5 border border-white/10 rounded-3xl px-4 py-2 flex items-center justify-between backdrop-blur">
            <IconButton icon={Home} label="Home" active={activeTab === "home"} onClick={() => setActiveTab("home")} />
            <IconButton icon={Globe2} label="World" active={activeTab === "world"} onClick={() => setActiveTab("world")} />
            <IconButton icon={UserCircle2} label="Twin" active={activeTab === "twin"} onClick={() => setActiveTab("twin")} />
            <IconButton icon={Clock3} label="Time" active={activeTab === "time"} onClick={() => setActiveTab("time")} />
          </nav>
        </div>
      </div>
    </div>
  );
}

function IconButton({ icon: Icon, label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center gap-1 px-3 py-2 rounded-2xl ${
        active ? "text-white" : "text-white/60 hover:text-white"
      }`}
      title={label}
    >
      <Icon size={20} />
      <span className="text-[10px] uppercase tracking-wide">{label}</span>
    </button>
  );
}

function Row({ icon: Icon, text }) {
  return (
    <div className="flex items-center gap-3 text-white/80 text-sm">
      <div className="p-2 rounded-xl bg-white/10 border border-white/10">
        <Icon size={16} className="text-white" />
      </div>
      <span>{text}</span>
    </div>
  );
}

function getTimeOfDay() {
  const h = new Date().getHours();
  if (h < 12) return "Morning";
  if (h < 18) return "Afternoon";
  return "Evening";
}

function suggestMessage(mood) {
  switch (mood.key) {
    case "fire":
      return "Let’s go! I’m fired up for today 🔥";
    case "cool":
      return "Chillin’ and vibing 🧊";
    case "sad":
      return "Could use a soft song and a hug.";
    case "mind":
      return "Brain = blown. Share something wild!";
    case "love":
      return "Sending warm vibes your way ❤️";
    default:
      return "Hello from LIFE OS";
  }
}
