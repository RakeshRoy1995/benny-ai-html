import { useState } from "react";
import { motion } from "framer-motion";
import { FiArrowUp, FiUser, FiMenu, FiPlay, FiGift } from "react-icons/fi";
import { HiSparkles } from "react-icons/hi2";
import { TbScale } from "react-icons/tb";
import { FaHeart } from "react-icons/fa6";

const quickActions = [
  {
    icon: <FiGift className="text-[#ec4899]" />,
    label: "Find a Gift",
    sub: "For someone special",
    bg: "bg-pink-100",
  },
  {
    icon: <HiSparkles className="text-[#a855f7]" />,
    label: "Surprise Me",
    sub: "I'm open to ideas",
    bg: "bg-purple-100",
  },
  {
    icon: <TbScale className="text-[#14b8a6]" />,
    label: "Compare Prices",
    sub: "Get the best deal",
    bg: "bg-teal-100",
  },
  {
    icon: <FaHeart className="text-[#eab308]" />,
    label: "Track Wishlist",
    sub: "Watch prices drop",
    bg: "bg-yellow-100",
  },
];

const suggestions = [
  "birthday gift for her",
  "gaming laptop under $1000",
  "running shoes for men",
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.15 },
  },
};
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const glass =
  "bg-white/55 backdrop-blur-xl border border-white/60 shadow-[0_4px_24px_rgba(120,110,160,0.12)]";

export default function BennySearchPage() {
  const [query, setQuery] = useState("");

  const handleSearch = () => {
    if (query.trim()) console.log("Search:", query);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Pacifico&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        .font-display { font-family: 'Plus Jakarta Sans', sans-serif; }
        .font-logo { font-family: 'Pacifico', cursive; }
      `}</style>

      <div className="relative w-full min-h-screen overflow-hidden font-display bg-[#f0ede8] flex flex-col">
        <img
          src={"/image/WebSite BG.svg"}
          alt="background"
          className="absolute inset-0 w-full h-full object-cover z-0"
        />
        <div className="absolute inset-0 z-[1] bg-[rgba(240,237,232,0.06)]" />

        <motion.nav
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 flex items-center justify-between px-5 sm:px-8 lg:px-10 pt-5 lg:pt-6 shrink-0"
        >
          <div className="flex flex-col leading-none">
            <div className="flex items-start gap-1">
              <span className="font-logo text-[22px] sm:text-[26px] lg:text-[30px] text-[#1a1a2e] leading-[1.1]">
                Benny&lsquo;s
              </span>
              <HiSparkles className="text-yellow-400 text-xs lg:text-sm mt-0.5" />
            </div>
            <span className="text-[9px] sm:text-[10px] lg:text-[11px] text-gray-500 tracking-wide font-medium mt-2">
              Your AI Shopping Companion
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className={`flex items-center gap-2 ${glass} rounded-full px-4 lg:px-5 py-2 lg:py-2.5 text-sm lg:text-[15px] font-semibold text-[#1a1a2e] hover:bg-white/70 transition-colors`}
            >
              <FiUser className="text-sm lg:text-base" />
              Sign in
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.08, rotate: 5 }}
              whileTap={{ scale: 0.94 }}
              className={`${glass} rounded-full w-10 h-10 lg:w-11 lg:h-11 flex items-center justify-center text-lg text-[#1a1a2e] hover:bg-white/70 transition-colors`}
            >
              <FiMenu />
            </motion.button>
          </div>
        </motion.nav>

        <div className="relative z-[5] flex-1 flex items-center justify-center w-full px-4 sm:px-8 py-6">
          <div className="relative w-full max-w-[1080px] flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, x: -40, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{
                duration: 0.8,
                delay: 0.3,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="hidden md:block absolute left-0 bottom-2 w-[140px] lg:w-[180px] xl:w-[210px] -translate-x-2 z-[6] pointer-events-none"
            >
              <motion.img
                src={"/image/benny_s_character.svg"}
                alt="Benny"
                animate={{ y: [0, -10, 0] }}
                transition={{
                  duration: 3.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="w-full object-contain [filter:drop-shadow(0_12px_28px_rgba(0,0,0,0.16))]"
              />
            </motion.div>

            <motion.div
              variants={container}
              initial="hidden"
              animate="show"
              className="flex flex-col items-center gap-3 lg:gap-4 w-full max-w-[700px] text-center"
            >
              <motion.h1
                variants={fadeUp}
                className="text-[34px] sm:text-[44px] lg:text-[54px] xl:text-[60px] font-extrabold text-[#1a1a2e] leading-[1.08] tracking-[-0.02em] m-0"
              >
                Hey there!{" "}
                <motion.span
                  className="inline-block align-middle"
                  animate={{ rotate: [0, 18, -8, 18, 0] }}
                  transition={{
                    duration: 1.6,
                    repeat: Infinity,
                    repeatDelay: 2.5,
                    ease: "easeInOut",
                  }}
                  style={{ transformOrigin: "70% 70%" }}
                >
                  👋
                </motion.span>
              </motion.h1>

              <motion.p
                variants={fadeUp}
                className="text-sm sm:text-base lg:text-[18px] text-[#3a3a4a] font-medium m-0"
              >
                I&lsquo;m Benny. What can I help you find today?
              </motion.p>

              <motion.div
                variants={fadeUp}
                className="
                relative w-full mt-2
                bg-white/80 backdrop-blur-xl
                rounded-[20px] lg:rounded-[24px]
                border border-white/70
                shadow-[0_10px_40px_rgba(120,100,200,0.14),0_2px_8px_rgba(0,0,0,0.05)]
                px-5 sm:px-6 pt-5 lg:pt-6 pb-4
                flex flex-col gap-4
              "
              >
                <input
                  type="text"
                  placeholder="Tell me what you need..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                  className="w-full bg-transparent border-none outline-none text-base sm:text-lg lg:text-[20px] text-[#1a1a2e] placeholder-gray-400 font-medium text-left"
                />

                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[11px] lg:text-[13px] text-gray-400 font-semibold">
                      Try:
                    </span>
                    {suggestions.map((s) => (
                      <motion.button
                        key={s}
                        whileHover={{ scale: 1.05, y: -1 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => setQuery(s)}
                        className="bg-white/60 border border-[#e7e4f0] rounded-full px-3 lg:px-3.5 py-1.5 text-[11px] lg:text-[13px] text-gray-500 font-medium hover:bg-white/90 hover:text-gray-700 transition-colors cursor-pointer whitespace-nowrap"
                      >
                        {s}
                      </motion.button>
                    ))}
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.92 }}
                    onClick={handleSearch}
                    className="flex-shrink-0 w-10 h-10 lg:w-11 lg:h-11 bg-[#5b4fcf] hover:bg-[#4c3fbf] rounded-full flex items-center justify-center text-white text-lg lg:text-xl shadow-[0_6px_18px_rgba(91,79,207,0.4)] transition-colors"
                  >
                    <FiArrowUp strokeWidth={2.5} />
                  </motion.button>
                </div>
              </motion.div>
              <motion.div
                variants={fadeUp}
                className="flex flex-wrap justify-center gap-2.5 lg:gap-3 mt-2"
              >
                {quickActions.map((action) => (
                  <motion.button
                    key={action.label}
                    whileHover={{ y: -4, scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ type: "spring", stiffness: 400, damping: 22 }}
                    className="flex items-center gap-2.5 bg-white/65 backdrop-blur-md rounded-[16px] px-3.5 py-2.5 lg:px-4 lg:py-3 border border-white/60 shadow-[0_2px_10px_rgba(0,0,0,0.05)] hover:bg-white/80 hover:shadow-[0_8px_24px_rgba(0,0,0,0.1)] transition-all cursor-pointer"
                  >
                    <div
                      className={`w-8 h-8 lg:w-9 lg:h-9 ${action.bg} rounded-[10px] flex items-center justify-center text-base lg:text-lg flex-shrink-0`}
                    >
                      {action.icon}
                    </div>
                    <div className="flex flex-col items-start gap-0.5">
                      <span className="text-[12px] lg:text-[14px] font-bold text-[#1a1a2e] whitespace-nowrap">
                        {action.label}
                      </span>
                      <span className="text-[10px] lg:text-[12px] text-gray-400 font-medium whitespace-nowrap">
                        {action.sub}
                      </span>
                    </div>
                  </motion.button>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>

        <div className="relative z-10 shrink-0 px-5 sm:px-8 lg:px-9 pb-5 lg:pb-7">
          <div className="flex items-end justify-between gap-4">
            <motion.button
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className={`hidden sm:flex items-center gap-2 shrink-0 ${glass} rounded-full px-4 lg:px-5 py-2.5 text-xs lg:text-[13px] font-semibold text-[#1a1a2e] hover:bg-white/70 transition-colors cursor-pointer`}
            >
              <FiPlay className="text-lg text-[#5b4fcf] fill-[#5b4fcf] bg-white p-1 rounded-full" />
              How Benny works
            </motion.button>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="text-center flex-1 min-w-0"
            >
              <p className="text-[13px] lg:text-[15px] text-gray-600 font-bold m-0">
                Smart. Personal.{" "}
                <span className="text-violet-500 italic">Joyful.</span>
              </p>
              <p className="hidden sm:block text-[11px] lg:text-[13px] text-gray-400 mt-1 m-0 font-medium">
                Benny finds the best, so you can focus on what matters.
              </p>
              <motion.div
                className="mt-1 flex justify-center"
                animate={{ scale: [1, 1.25, 1] }}
                transition={{
                  duration: 1.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <FaHeart className="text-violet-500 text-xs" />
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{
                duration: 0.6,
                delay: 0.9,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -3 }}
              className={`hidden sm:flex items-center gap-3 shrink-0 ${glass} rounded-[16px] px-3.5 lg:px-4 py-2.5 lg:py-3 cursor-pointer`}
            >
              <div className="relative w-9 h-9 lg:w-10 lg:h-10 rounded-full bg-[#e8e4ff] overflow-hidden flex-shrink-0">
                <img
                  src={"/image/benny_s_character.svg"}
                  alt="Benny"
                  className="w-full h-full object-cover scale-[1.3] translate-y-1"
                />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-400 rounded-full border-2 border-white" />
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-[12px] lg:text-[13px] font-bold text-[#1a1a2e]">
                  I&lsquo;m here to help!
                </span>
                <span className="text-[10px] lg:text-[12px] text-gray-400 font-medium">
                  Ask me anything.
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </>
  );
}
