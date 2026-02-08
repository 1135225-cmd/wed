import React, { useState, useEffect, useRef } from "react";
import {
  Music,
  Pause,
  MapPin,
  Calendar,
  Clock,
  Camera,
  Utensils,
  Sparkles,
  BookOpen,
  X,
} from "lucide-react";

// --- РИСОВАННЫЕ ЦВЕТОЧНЫЕ ЭЛЕМЕНТЫ ---

const HandDrawnFlower = ({ className = "", variant = 1 }) => {
  const flowers = [
    // Вариант 1: Цветок с листьями
    <g key="f1">
      <path
        d="M50 80 Q52 60 50 40"
        stroke="#800020"
        strokeWidth="1.2"
        fill="none"
        strokeLinecap="round"
      />
      <circle
        cx="50"
        cy="35"
        r="8"
        stroke="#800020"
        strokeWidth="1"
        fill="none"
      />
      <circle
        cx="45"
        cy="28"
        r="4"
        stroke="#800020"
        strokeWidth="0.8"
        fill="#800020"
        opacity="0.1"
      />
      <circle
        cx="55"
        cy="28"
        r="4"
        stroke="#800020"
        strokeWidth="0.8"
        fill="#800020"
        opacity="0.1"
      />
      <circle
        cx="50"
        cy="23"
        r="4"
        stroke="#800020"
        strokeWidth="0.8"
        fill="#800020"
        opacity="0.1"
      />
      <circle
        cx="45"
        cy="35"
        r="4"
        stroke="#800020"
        strokeWidth="0.8"
        fill="#800020"
        opacity="0.1"
      />
      <circle
        cx="55"
        cy="35"
        r="4"
        stroke="#800020"
        strokeWidth="0.8"
        fill="#800020"
        opacity="0.1"
      />
      <circle
        cx="50"
        cy="41"
        r="4"
        stroke="#800020"
        strokeWidth="0.8"
        fill="#800020"
        opacity="0.1"
      />
      <path
        d="M35 55 Q30 50 35 45 Q40 50 35 55"
        stroke="#800020"
        strokeWidth="0.8"
        fill="#800020"
        opacity="0.05"
      />
      <path
        d="M65 65 Q70 60 65 55 Q60 60 65 65"
        stroke="#800020"
        strokeWidth="0.8"
        fill="#800020"
        opacity="0.05"
      />
    </g>,
    // Вариант 2: Ветка с цветочками
    <g key="f2">
      <path
        d="M20 80 Q35 60 50 40 Q65 25 80 20"
        stroke="#800020"
        strokeWidth="1"
        fill="none"
        strokeLinecap="round"
      />
      <circle
        cx="30"
        cy="68"
        r="5"
        stroke="#800020"
        strokeWidth="0.8"
        fill="#800020"
        opacity="0.08"
      />
      <circle
        cx="42"
        cy="52"
        r="6"
        stroke="#800020"
        strokeWidth="0.8"
        fill="#800020"
        opacity="0.08"
      />
      <circle
        cx="58"
        cy="35"
        r="5"
        stroke="#800020"
        strokeWidth="0.8"
        fill="#800020"
        opacity="0.08"
      />
      <circle
        cx="72"
        cy="24"
        r="4"
        stroke="#800020"
        strokeWidth="0.8"
        fill="#800020"
        opacity="0.08"
      />
      <path
        d="M25 75 Q20 73 22 70"
        stroke="#800020"
        strokeWidth="0.6"
        fill="none"
      />
      <path
        d="M37 58 Q32 56 34 52"
        stroke="#800020"
        strokeWidth="0.6"
        fill="none"
      />
    </g>,
    // Вариант 3: Листья
    <g key="f3">
      <path
        d="M50 85 Q55 70 50 55 Q45 70 50 85"
        stroke="#800020"
        strokeWidth="0.9"
        fill="#800020"
        opacity="0.05"
      />
      <path
        d="M60 75 Q68 65 65 50 Q58 60 60 75"
        stroke="#800020"
        strokeWidth="0.9"
        fill="#800020"
        opacity="0.05"
      />
      <path
        d="M40 75 Q32 65 35 50 Q42 60 40 75"
        stroke="#800020"
        strokeWidth="0.9"
        fill="#800020"
        opacity="0.05"
      />
      <path
        d="M50 55 L50 60 M50 65 L50 70"
        stroke="#800020"
        strokeWidth="0.5"
        opacity="0.3"
      />
    </g>,
    // Вариант 4: Роза
    <g key="f4">
      <circle
        cx="50"
        cy="40"
        r="12"
        stroke="#800020"
        strokeWidth="1"
        fill="none"
      />
      <circle
        cx="50"
        cy="40"
        r="8"
        stroke="#800020"
        strokeWidth="0.9"
        fill="none"
      />
      <circle
        cx="50"
        cy="40"
        r="4"
        stroke="#800020"
        strokeWidth="0.8"
        fill="#800020"
        opacity="0.1"
      />
      <path
        d="M50 52 Q52 70 50 85"
        stroke="#800020"
        strokeWidth="1.2"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M40 60 Q35 58 38 54"
        stroke="#800020"
        strokeWidth="0.8"
        fill="#800020"
        opacity="0.06"
      />
      <path
        d="M60 70 Q65 68 62 64"
        stroke="#800020"
        strokeWidth="0.8"
        fill="#800020"
        opacity="0.06"
      />
    </g>,
    // Вариант 5: Букет маленьких цветков
    <g key="f5">
      <path
        d="M50 90 L50 50"
        stroke="#800020"
        strokeWidth="1"
        fill="none"
        strokeLinecap="round"
      />
      <circle
        cx="45"
        cy="45"
        r="4"
        stroke="#800020"
        strokeWidth="0.7"
        fill="#800020"
        opacity="0.08"
      />
      <circle
        cx="55"
        cy="42"
        r="5"
        stroke="#800020"
        strokeWidth="0.7"
        fill="#800020"
        opacity="0.08"
      />
      <circle
        cx="50"
        cy="38"
        r="4"
        stroke="#800020"
        strokeWidth="0.7"
        fill="#800020"
        opacity="0.08"
      />
      <circle
        cx="42"
        cy="52"
        r="3"
        stroke="#800020"
        strokeWidth="0.7"
        fill="#800020"
        opacity="0.08"
      />
      <circle
        cx="58"
        cy="50"
        r="3"
        stroke="#800020"
        strokeWidth="0.7"
        fill="#800020"
        opacity="0.08"
      />
    </g>,
    // Вариант 6: Изогнутая ветка
    <g key="f6">
      <path
        d="M30 20 Q50 35 40 60 Q35 80 50 90"
        stroke="#800020"
        strokeWidth="1"
        fill="none"
        strokeLinecap="round"
      />
      <circle
        cx="35"
        cy="28"
        r="4"
        stroke="#800020"
        strokeWidth="0.7"
        fill="#800020"
        opacity="0.07"
      />
      <circle
        cx="47"
        cy="42"
        r="5"
        stroke="#800020"
        strokeWidth="0.7"
        fill="#800020"
        opacity="0.07"
      />
      <circle
        cx="38"
        cy="55"
        r="4"
        stroke="#800020"
        strokeWidth="0.7"
        fill="#800020"
        opacity="0.07"
      />
      <circle
        cx="42"
        cy="72"
        r="5"
        stroke="#800020"
        strokeWidth="0.7"
        fill="#800020"
        opacity="0.07"
      />
    </g>,
    // Вариант 7: Тюльпан
    <g key="f7">
      <path
        d="M50 90 L50 45"
        stroke="#800020"
        strokeWidth="1.1"
        fill="none"
        strokeLinecap="round"
      />
      <ellipse
        cx="50"
        cy="35"
        rx="8"
        ry="12"
        stroke="#800020"
        strokeWidth="0.9"
        fill="#800020"
        opacity="0.06"
      />
      <path
        d="M42 40 Q50 30 58 40"
        stroke="#800020"
        strokeWidth="0.8"
        fill="none"
      />
      <path
        d="M35 60 Q30 58 35 55"
        stroke="#800020"
        strokeWidth="0.7"
        fill="#800020"
        opacity="0.05"
      />
      <path
        d="M65 70 Q70 68 65 65"
        stroke="#800020"
        strokeWidth="0.7"
        fill="#800020"
        opacity="0.05"
      />
    </g>,
    // Вариант 8: Полевые цветы
    <g key="f8">
      <path
        d="M40 90 L40 60"
        stroke="#800020"
        strokeWidth="0.8"
        fill="none"
      />
      <path
        d="M50 90 L50 55"
        stroke="#800020"
        strokeWidth="0.8"
        fill="none"
      />
      <path
        d="M60 90 L60 65"
        stroke="#800020"
        strokeWidth="0.8"
        fill="none"
      />
      <circle
        cx="40"
        cy="58"
        r="3"
        stroke="#800020"
        strokeWidth="0.6"
        fill="#800020"
        opacity="0.07"
      />
      <circle
        cx="50"
        cy="53"
        r="4"
        stroke="#800020"
        strokeWidth="0.6"
        fill="#800020"
        opacity="0.07"
      />
      <circle
        cx="60"
        cy="63"
        r="3"
        stroke="#800020"
        strokeWidth="0.6"
        fill="#800020"
        opacity="0.07"
      />
    </g>,
    // Вариант 9: Орнамент
    <g key="f9">
      <path
        d="M50 20 Q70 30 60 50 Q70 70 50 80 Q30 70 40 50 Q30 30 50 20"
        stroke="#800020"
        strokeWidth="0.8"
        fill="none"
      />
      <circle
        cx="50"
        cy="50"
        r="5"
        stroke="#800020"
        strokeWidth="0.7"
        fill="#800020"
        opacity="0.06"
      />
      <path
        d="M50 30 L50 35 M50 65 L50 70"
        stroke="#800020"
        strokeWidth="0.5"
        opacity="0.3"
      />
    </g>,
  ];

  return (
    <svg viewBox="0 0 100 100" className={`${className}`}>
      {flowers[variant - 1]}
    </svg>
  );
};

// Декоративные завитки
const DecorativeSwirl = ({ className = "", variant = 1 }) => {
  const swirls = [
    <path
      key="s1"
      d="M10 50 Q30 30 50 50 T90 50"
      stroke="#800020"
      strokeWidth="0.5"
      fill="none"
      opacity="0.3"
    />,
    <path
      key="s2"
      d="M20 20 Q40 40 20 60 Q0 80 20 100"
      stroke="#800020"
      strokeWidth="0.5"
      fill="none"
      opacity="0.3"
    />,
    <path
      key="s3"
      d="M0 50 Q20 20 50 30 Q80 40 100 20"
      stroke="#800020"
      strokeWidth="0.5"
      fill="none"
      opacity="0.3"
    />,
    <g key="s4">
      <path
        d="M30 10 Q50 30 70 10"
        stroke="#800020"
        strokeWidth="0.5"
        fill="none"
        opacity="0.3"
      />
      <path
        d="M30 90 Q50 70 70 90"
        stroke="#800020"
        strokeWidth="0.5"
        fill="none"
        opacity="0.3"
      />
    </g>,
  ];

  return (
    <svg viewBox="0 0 100 100" className={`${className}`}>
      {swirls[variant - 1] || swirls[0]}
    </svg>
  );
};

const DesignHeart = ({ className = "", delay = 0 }) => (
  <svg
    viewBox="0 0 24 24"
    className={`fill-[#800020] opacity-40 animate-soft-glow ${className}`}
    style={{ animationDelay: `${delay}ms` }}
    width="24"
    height="24"
  >
    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
  </svg>
);

// Паттерн из сердечек для фона
const HeartsPattern = () => (
  <svg width="0" height="0" className="absolute">
    <defs>
      <pattern
        id="hearts-pattern"
        x="0"
        y="0"
        width="80"
        height="80"
        patternUnits="userSpaceOnUse"
      >
        <path
          d="M20 25l-1.45-1.32C15.4 21.36 13 19.28 13 16.5 13 14.42 14.42 13 16.5 13c1.24 0 2.41.61 3.5 1.59 1.09-.98 2.26-1.59 3.5-1.59 2.08 0 3.5 1.42 3.5 3.5 0 2.78-2.4 4.86-5.55 7.54L20 25z"
          fill="#800020"
          opacity="0.03"
        />
        <path
          d="M60 65l-1.45-1.32C55.4 61.36 53 59.28 53 56.5 53 54.42 54.42 53 56.5 53c1.24 0 2.41.61 3.5 1.59 1.09-.98 2.26-1.59 3.5-1.59 2.08 0 3.5 1.42 3.5 3.5 0 2.78-2.4 4.86-5.55 7.54L60 65z"
          fill="#800020"
          opacity="0.03"
        />
        <path
          d="M40 45l-1.45-1.32C35.4 41.36 33 39.28 33 36.5 33 34.42 34.42 33 36.5 33c1.24 0 2.41.61 3.5 1.59 1.09-.98 2.26-1.59 3.5-1.59 2.08 0 3.5 1.42 3.5 3.5 0 2.78-2.4 4.86-5.55 7.54L40 45z"
          fill="#800020"
          opacity="0.02"
        />
      </pattern>
    </defs>
  </svg>
);

const AccentCircle = ({ className = "", size = "100" }) => (
  <svg
    viewBox="0 0 100 100"
    className={`absolute opacity-[0.03] pointer-events-none ${className}`}
    width={size}
    height={size}
  >
    <circle
      cx="50"
      cy="50"
      r="48"
      fill="none"
      stroke="#800020"
      strokeWidth="0.5"
      strokeDasharray="2 4"
    />
  </svg>
);

// --- КОМПОНЕНТЫ ФОНА ---

const BackgroundPaper = ({
  className = "",
  rotate = 0,
  opacity = "opacity-[0.06]",
}) => (
  <div
    className={`absolute bg-[#F4F1EA] shadow-[5px_5px_25px_rgba(0,0,0,0.02)] border-l border-black/5 pointer-events-none ${opacity} ${className}`}
    style={{
      transform: `rotate(${rotate}deg)`,
      width: "240px",
      height: "340px",
    }}
  >
    <div className="p-10 font-serif text-[11px] text-gray-500 overflow-hidden leading-relaxed italic">
      {Array(10)
        .fill(
          "Наша история любви, написанная на небесах, навсегда в наших сердцах. Любовь — это путешествие, которое никогда не заканчивается...",
        )
        .join(" ")}
    </div>
    <div className="absolute bottom-4 right-6 font-hand text-[14px] text-[#800020]/20">
      М + И
    </div>
  </div>
);

const CalligraphyText = ({
  text,
  className = "",
  rotate = 0,
}) => (
  <div
    className={`absolute font-hand text-[#800020] opacity-[0.08] whitespace-nowrap pointer-events-none select-none tracking-tight ${className}`}
    style={{ transform: `rotate(${rotate}deg)` }}
  >
    {text}
  </div>
);

// --- ВСПОМОГАТЕЛЬНЫЕ КОМПОНЕНТЫ ---

const Reveal = ({
  children,
  delay = 0,
  direction = "up",
  className = "",
}) => {
  const [isVisible, setVisible] = useState(false);
  const domRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 },
    );
    if (domRef.current) observer.observe(domRef.current);
    return () => observer.disconnect();
  }, []);

  const styles = {
    up: "translateY(50px)",
    zoom: "scale(0.94)",
    left: "translateX(-50px)",
    right: "translateX(50px)",
  };

  return (
    <div
      ref={domRef}
      className={`transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${className}`}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "none" : styles[direction],
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  );
};

const Polaroid = ({
  src,
  rotate = 0,
  isBaby = false,
  className = "",
  onClick,
}: {
  src: string;
  rotate?: number;
  isBaby?: boolean;
  className?: string;
  onClick?: () => void;
}) => (
  <div
    className={`bg-white p-4 pb-14 shadow-[30px_30px_60px_rgba(0,0,0,0.07)] border border-gray-100 relative group transition-transform duration-700 hover:scale-[1.02] ${onClick ? "cursor-pointer" : ""} ${className}`}
    style={{ transform: `rotate(${rotate}deg)` }}
    onClick={onClick}
  >
    {isBaby && (
      <div className="absolute -top-5 left-1/2 -translate-x-1/2 w-14 h-10 bg-[#E8E4D9]/80 backdrop-blur-md border border-white/30 z-10 rounded-sm shadow-sm"></div>
    )}
    <div className="relative aspect-[4/5] bg-[#F9F9F9] overflow-hidden">
      <img
        src={src}
        alt="wedding"
        className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-[#800020]/5 mix-blend-multiply opacity-40"></div>
    </div>
    <div className="absolute bottom-4 left-0 w-full text-center font-hand text-xs text-gray-300 opacity-50 italic">
      forever together
    </div>
    <div className="absolute inset-0 paper-texture opacity-30 pointer-events-none"></div>
  </div>
);

// --- ОСНОВНОЙ КОМПОНЕНТ ---

export default function App() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [lightboxImage, setLightboxImage] = useState<
    string | null
  >(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    // Автоматически запускаем музыку при загрузке страницы
    const playMusic = () => {
      if (audioRef.current) {
        audioRef.current
          .play()
          .then(() => {
            setIsPlaying(true);
          })
          .catch((e) => {
            console.log("Autoplay blocked:", e);
            // Браузер блокирует автоплей, пользователь должен нажать кнопку
          });
      }
    };

    // Небольшая задержка для лучшего UX
    const timer = setTimeout(playMusic, 500);
    return () => clearTimeout(timer);
  }, []);

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch((e) => console.log(e));
      }
      setIsPlaying(!isPlaying);
    }
  };

  const openLightbox = (src: string) => {
    setLightboxImage(src);
  };

  const closeLightbox = () => {
    setLightboxImage(null);
  };

  return (
    <div className="min-h-screen bg-[#FDFCF9] text-[#2C2C2C] overflow-x-hidden font-sans selection:bg-[#800020]/10 selection:text-[#800020]">
      <HeartsPattern />
      <audio
        ref={audioRef}
        src="https://cdn.pixabay.com/audio/2022/10/14/audio_9939f792cb.mp3"
        loop
      />

      {/* Lightbox для просмотра фотографий */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn"
          onClick={closeLightbox}
        >
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 text-white/80 hover:text-white transition-colors z-10"
          >
            <X size={40} />
          </button>
          <img
            src={lightboxImage}
            alt="Full size"
            className="max-w-full max-h-[90vh] object-contain shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,400&family=Marck+Script&family=Montserrat:wght@100;300;400&display=swap');
        .font-serif { font-family: 'Cormorant Garamond', serif; }
        .font-hand { font-family: 'Marck Script', cursive; }
        .font-sans { font-family: 'Montserrat', sans-serif; }
        .paper-texture { background-image: url("https://www.transparenttextures.com/patterns/natural-paper.png"); }
        @keyframes softGlow {
          0%, 100% { opacity: 0.3; transform: scale(1); filter: blur(0px); }
          50% { opacity: 0.6; transform: scale(1.15); filter: blur(1px); }
        }
        .animate-soft-glow { animation: softGlow 6s ease-in-out infinite; }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow { animation: spin-slow 20s linear infinite; }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fadeIn { animation: fadeIn 0.3s ease-out; }
        .highlight-text {
          background: linear-gradient(180deg, transparent 60%, rgba(128, 0, 32, 0.15) 60%);
          padding: 0 0.2em;
        }
      `}</style>

      {/* Премиальный плеер */}
      <div className="fixed top-6 right-6 md:top-10 md:right-10 z-50">
        <button
          onClick={toggleMusic}
          className="group relative flex items-center gap-3 md:gap-5 bg-white/30 backdrop-blur-2xl border border-white/50 px-4 py-2 md:px-6 md:py-3 rounded-full shadow-sm hover:bg-[#800020] hover:text-white transition-all duration-700"
        >
          <span className="hidden md:block font-sans text-[10px] font-bold tracking-[0.3em] uppercase">
            МУЗЫКА ЛЮБВИ
          </span>
          <div className="relative flex items-center justify-center">
            {isPlaying ? (
              <Pause size={14} />
            ) : (
              <Music size={14} />
            )}
            <div
              className={`absolute -inset-3 border border-current rounded-full opacity-10 ${isPlaying ? "animate-ping" : ""}`}
            ></div>
          </div>
        </button>
      </div>

      {/* --- ЭКРАН 1: ГЛАВНЫЙ --- */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-4 md:px-6 py-12 overflow-hidden bg-[#FDFCF9]">
        <AccentCircle className="-top-20 -left-20" size="400" />
        <BackgroundPaper
          className="hidden md:block top-[8%] -left-16"
          rotate={-12}
          opacity="opacity-[0.1]"
        />
        <BackgroundPaper
          className="hidden md:block bottom-[12%] -right-20"
          rotate={15}
          opacity="opacity-[0.08]"
        />
        <CalligraphyText
          text="навсегда вместе"
          className="hidden md:block top-[35%] left-[2%] text-[9vw]"
          rotate={-6}
        />

        {/* Больше декоративных цветов на главном экране */}
        <HandDrawnFlower
          className="absolute top-[5%] right-[2%] w-40 h-40 md:w-80 md:h-80 opacity-20"
          variant={1}
        />
        <HandDrawnFlower
          className="absolute top-[15%] left-[5%] w-24 h-24 md:w-48 md:h-48 opacity-15"
          variant={7}
        />
        <HandDrawnFlower
          className="absolute bottom-[5%] left-[5%] w-32 h-32 md:w-48 md:h-48 opacity-15"
          variant={2}
        />
        <HandDrawnFlower
          className="absolute bottom-[10%] right-[8%] w-24 h-24 md:w-40 md:h-40 opacity-15"
          variant={3}
        />
        <HandDrawnFlower
          className="absolute top-[40%] right-[10%] w-20 h-20 md:w-32 md:h-32 opacity-10"
          variant={5}
        />
        <HandDrawnFlower
          className="absolute bottom-[35%] left-[3%] w-16 h-16 md:w-28 md:h-28 opacity-12"
          variant={8}
        />
        <DecorativeSwirl
          className="absolute top-[20%] right-[15%] w-20 h-20 opacity-15"
          variant={1}
        />
        <DecorativeSwirl
          className="absolute bottom-[20%] right-[5%] w-16 h-16 opacity-12"
          variant={3}
        />

        <DesignHeart
          className="absolute top-[20%] left-[8%] md:left-[15%] scale-100 md:scale-150"
          delay={200}
        />

        <div className="relative z-10 flex flex-col items-center w-full max-w-5xl">
          <Reveal delay={200}>
            <div className="font-sans text-[9px] md:text-[11px] uppercase tracking-[0.8em] md:tracking-[1.2em] text-[#800020]/40 mb-12 md:mb-20 border-b border-[#800020]/10 pb-2">
              Приглашение на свадьбу
            </div>
          </Reveal>

          {/* Изменили расположение фото - теперь они рядом друг с другом */}
          <div className="relative flex items-center justify-center w-full mb-16 md:mb-24 gap-6 md:gap-12">
            <Reveal
              direction="left"
              delay={500}
              className="relative z-10 w-[42%] md:w-auto"
            >
              <Polaroid
                src="https://images.unsplash.com/photo-1645968094392-93803370ed67?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYWJ5JTIwYm95JTIwcG9ydHJhaXQlMjB2aW50YWdlfGVufDF8fHx8MTc3MDU1NDk5OHww&ixlib=rb-4.1.0&q=80&w=1080"
                rotate={-5}
                isBaby={true}
                className="w-full md:w-72"
                onClick={() =>
                  openLightbox(
                    "https://images.unsplash.com/photo-1645968094392-93803370ed67?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYWJ5JTIwYm95JTIwcG9ydHJhaXQlMjB2aW50YWdlfGVufDF8fHx8MTc3MDU1NDk5OHww&ixlib=rb-4.1.0&q=80&w=1080",
                  )
                }
              />
            </Reveal>

            <Reveal
              direction="right"
              delay={700}
              className="relative z-10 w-[42%] md:w-auto"
            >
              <Polaroid
                src="https://images.unsplash.com/photo-1720382397012-8db917e202aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYWJ5JTIwZ2lybCUyMHBvcnRyYWl0JTIwdmludGFnZXxlbnwxfHx8fDE3NzA1NTQ5OTh8MA&ixlib=rb-4.1.0&q=80&w=1080"
                rotate={5}
                isBaby={true}
                className="w-full md:w-72"
                onClick={() =>
                  openLightbox(
                    "https://images.unsplash.com/photo-1720382397012-8db917e202aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYWJ5JTIwZ2lybCUyMHBvcnRyYWl0JTIwdmludGFnZXxlbnwxfHx8fDE3NzA1NTQ5OTh8MA&ixlib=rb-4.1.0&q=80&w=1080",
                  )
                }
              />
            </Reveal>
          </div>

          <Reveal
            delay={1000}
            className="text-center relative px-4"
          >
            <div className="absolute -top-6 md:-top-10 left-1/2 -translate-x-1/2 font-hand text-lg md:text-2xl text-[#800020]/20">
              с любовью к вам
            </div>
            <h1 className="font-hand text-5xl md:text-7xl lg:text-9xl text-[#800020] mb-6 md:mb-8 tracking-tighter">
              Михаил{" "}
              <span className="text-[#800020]/50">&</span> Ирина
            </h1>
            <div className="flex items-center justify-center gap-4 md:gap-8 mb-8 flex-wrap">
              <div className="h-px w-12 md:w-20 bg-gradient-to-r from-transparent to-[#800020]/30"></div>
              <div className="font-serif text-xl md:text-3xl lg:text-4xl tracking-[0.2em] md:tracking-[0.3em] text-gray-400 font-extralight uppercase whitespace-nowrap">
                <span className="highlight-text font-semibold text-[#800020]">
                  18 АПРЕЛЯ
                </span>{" "}
                2026
              </div>
              <div className="h-px w-12 md:w-20 bg-gradient-to-l from-transparent to-[#800020]/30"></div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* --- ЭКРАН 2: ИСТОРИЯ (С ФОНОМ СЕРДЕЧЕК) --- */}
      <section className="relative py-32 md:py-56 px-4 md:px-6 bg-white overflow-hidden">
        {/* Фон с паттерном сердечек */}
        <svg width="0" height="0" className="absolute">
          <defs>
            <pattern
              id="hearts-pattern-bg"
              x="0"
              y="0"
              width="80"
              height="80"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M20 25l-1.45-1.32C15.4 21.36 13 19.28 13 16.5 13 14.42 14.42 13 16.5 13c1.24 0 2.41.61 3.5 1.59 1.09-.98 2.26-1.59 3.5-1.59 2.08 0 3.5 1.42 3.5 3.5 0 2.78-2.4 4.86-5.55 7.54L20 25z"
                fill="#800020"
                opacity="0.03"
              />
              <path
                d="M60 65l-1.45-1.32C55.4 61.36 53 59.28 53 56.5 53 54.42 54.42 53 56.5 53c1.24 0 2.41.61 3.5 1.59 1.09-.98 2.26-1.59 3.5-1.59 2.08 0 3.5 1.42 3.5 3.5 0 2.78-2.4 4.86-5.55 7.54L60 65z"
                fill="#800020"
                opacity="0.03"
              />
              <path
                d="M40 45l-1.45-1.32C35.4 41.36 33 39.28 33 36.5 33 34.42 34.42 33 36.5 33c1.24 0 2.41.61 3.5 1.59 1.09-.98 2.26-1.59 3.5-1.59 2.08 0 3.5 1.42 3.5 3.5 0 2.78-2.4 4.86-5.55 7.54L40 45z"
                fill="#800020"
                opacity="0.02"
              />
            </pattern>
          </defs>
        </svg>
        <div
          className="absolute inset-0"
          style={{ backgroundImage: "url(#hearts-pattern-bg)" }}
        ></div>

        <BackgroundPaper
          className="hidden md:block top-1/3 right-[-50px]"
          rotate={10}
        />
        <AccentCircle className="top-1/2 right-0" size="600" />
        <CalligraphyText
          text="история нашей любви"
          className="hidden md:block bottom-24 left-0 text-[7vw]"
          rotate={-3}
        />

        {/* Больше цветов на экране истории */}
        <HandDrawnFlower
          className="absolute bottom-[2%] left-[2%] w-[30vw] h-[30vw] md:w-[40vw] md:h-[40vw] opacity-[0.06]"
          variant={2}
        />
        <HandDrawnFlower
          className="absolute top-[10%] right-[5%] w-32 h-32 md:w-56 md:h-56 opacity-10"
          variant={4}
        />
        <HandDrawnFlower
          className="absolute top-[50%] left-[8%] w-24 h-24 md:w-40 md:h-40 opacity-8"
          variant={6}
        />
        <HandDrawnFlower
          className="absolute bottom-[30%] right-[10%] w-28 h-28 md:w-48 md:h-48 opacity-10"
          variant={9}
        />
        <DecorativeSwirl
          className="absolute top-[25%] left-[5%] w-20 h-20 opacity-12"
          variant={2}
        />
        <DecorativeSwirl
          className="absolute bottom-[15%] right-[15%] w-16 h-16 opacity-10"
          variant={4}
        />

        <div className="max-w-7xl mx-auto relative z-10">
          <Reveal className="text-center mb-24 md:mb-40">
            <h2 className="font-serif text-4xl md:text-6xl lg:text-8xl italic text-[#800020] font-light mb-6 md:mb-10">
              Уже{" "}
              <span className="highlight-text">догадались</span>
              ?
            </h2>
            <div className="w-px h-12 md:h-20 bg-[#800020]/20 mx-auto mb-6 md:mb-10"></div>
            <p className="font-sans text-[10px] md:text-xs uppercase tracking-[0.4em] md:tracking-[0.6em] text-gray-400 leading-[2.5] max-w-xl mx-auto italic opacity-70 px-4">
              Это те самые дети, которые спустя годы решили{" "}
              <span className="highlight-text text-[#800020]">
                объединить свои судьбы
              </span>{" "}
              в одну большую историю
            </p>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-16 items-center">
            <div className="lg:col-span-5 relative">
              <Reveal direction="left" delay={200}>
                <div className="relative group">
                  <HandDrawnFlower
                    className="absolute -top-20 md:-top-32 -left-12 md:-left-24 w-40 h-40 md:w-64 md:h-64 opacity-[0.2]"
                    variant={3}
                  />
                  <Polaroid
                    src="https://images.unsplash.com/photo-1514846528774-8de9d4a07023?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb21hbnRpYyUyMGNvdXBsZSUyMG91dGRvb3J8ZW58MXx8fHwxNzcwNTQzODMyfDA&ixlib=rb-4.1.0&q=80&w=1080"
                    rotate={-4}
                    className="w-full shadow-3xl"
                    onClick={() =>
                      openLightbox(
                        "https://images.unsplash.com/photo-1514846528774-8de9d4a07023?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb21hbnRpYyUyMGNvdXBsZSUyMG91dGRvb3J8ZW58MXx8fHwxNzcwNTQzODMyfDA&ixlib=rb-4.1.0&q=80&w=1080",
                      )
                    }
                  />
                  <div className="absolute -bottom-6 md:-bottom-8 -right-6 md:-right-8 w-16 h-16 md:w-24 md:h-24 border border-[#800020]/10 rounded-full flex items-center justify-center bg-white/40 backdrop-blur-sm">
                    <Sparkles className="text-[#800020]/30 animate-pulse w-5 h-5 md:w-6 md:h-6" />
                  </div>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-2 flex flex-col items-center gap-6 md:gap-10 py-8 md:py-16">
              <div className="w-px h-20 md:h-40 bg-gradient-to-b from-transparent via-[#800020]/20 to-transparent"></div>
              <div className="relative">
                <DesignHeart className="opacity-80 scale-[1.5] md:scale-[2]" />
                <div className="absolute -inset-4 md:-inset-6 border border-[#800020]/10 rounded-full animate-spin-slow"></div>
              </div>
              <div className="w-px h-20 md:h-40 bg-gradient-to-t from-transparent via-[#800020]/20 to-transparent"></div>
            </div>

            <div className="lg:col-span-5">
              <Reveal direction="right" delay={500}>
                <div className="relative group">
                  <CalligraphyText
                    text="любовь"
                    className="hidden md:block -top-16 -right-16 text-8xl opacity-10"
                    rotate={12}
                  />
                  <Polaroid
                    src="https://images.unsplash.com/photo-1542732859-1ea42bab780a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3VwbGUlMjBsb3ZlJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzcwNTU0OTk5fDA&ixlib=rb-4.1.0&q=80&w=1080"
                    rotate={5}
                    className="w-full shadow-3xl"
                    onClick={() =>
                      openLightbox(
                        "https://images.unsplash.com/photo-1542732859-1ea42bab780a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3VwbGUlMjBsb3ZlJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzcwNTU0OTk5fDA&ixlib=rb-4.1.0&q=80&w=1080",
                      )
                    }
                  />
                  <HandDrawnFlower
                    className="absolute -bottom-16 md:-bottom-24 -left-12 md:-left-20 w-32 h-32 md:w-56 md:h-56 opacity-15"
                    variant={1}
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* --- ЭКРАН 3: ТАЙМЛАЙН --- */}
      <section className="relative py-32 md:py-56 px-4 md:px-6 bg-[#FAF9F6] paper-texture overflow-hidden">
        <BackgroundPaper
          className="hidden md:block top-10 left-10"
          rotate={-5}
          opacity="opacity-[0.05]"
        />
        <AccentCircle
          className="bottom-0 right-0 opacity-[0.02]"
          size="800"
        />

        {/* Больше цветов на таймлайне */}
        <HandDrawnFlower
          className="absolute top-10 right-10 w-32 h-32 md:w-56 md:h-56 opacity-10"
          variant={1}
        />
        <HandDrawnFlower
          className="absolute bottom-10 left-10 w-32 h-32 md:w-48 md:h-48 opacity-10"
          variant={2}
        />
        <HandDrawnFlower
          className="absolute top-[30%] left-[5%] w-24 h-24 md:w-40 md:h-40 opacity-8"
          variant={7}
        />
        <HandDrawnFlower
          className="absolute bottom-[35%] right-[8%] w-28 h-28 md:w-44 md:h-44 opacity-10"
          variant={5}
        />
        <HandDrawnFlower
          className="absolute top-[60%] right-[3%] w-20 h-20 md:w-32 md:h-32 opacity-8"
          variant={8}
        />
        <DecorativeSwirl
          className="absolute top-[45%] left-[10%] w-16 h-16 opacity-10"
          variant={1}
        />
        <DecorativeSwirl
          className="absolute bottom-[25%] right-[12%] w-20 h-20 opacity-12"
          variant={3}
        />

        <div className="max-w-5xl mx-auto relative z-10">
          <Reveal className="text-center mb-24 md:mb-40">
            <div className="font-hand text-5xl md:text-7xl lg:text-9xl text-[#800020] mb-4 md:mb-6">
              Программа Дня
            </div>
            <p className="font-serif text-lg md:text-2xl italic text-gray-400">
              маленькие моменты{" "}
              <span className="highlight-text text-[#800020]">
                большого счастья
              </span>
            </p>
          </Reveal>

          <div className="space-y-24 md:space-y-48">
            {[
              {
                time: "11:30",
                title: "Регистрация",
                desc: "Самый трогательный момент в кругу самых близких в Раменском ЗАГСе",
                icon: (
                  <Clock size={20} className="md:w-6 md:h-6" />
                ),
              },
              {
                time: "14:00",
                title: "Фотосессия",
                desc: "Прогулка по живописным местам, ловим искренние улыбки и взгляды",
                icon: (
                  <Camera size={20} className="md:w-6 md:h-6" />
                ),
              },
              {
                time: "17:00",
                title: "Свадебный Ужин",
                desc: "Уютный вечер, теплые тосты и танцы до самого утра",
                icon: (
                  <Utensils
                    size={20}
                    className="md:w-6 md:h-6"
                  />
                ),
              },
            ].map((item, i) => (
              <Reveal key={i} delay={i * 200}>
                <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16 group">
                  <div className="font-hand text-5xl md:text-7xl text-[#800020]/15 w-full md:w-48 text-center md:text-right group-hover:text-[#800020] transition-all duration-1000 group-hover:scale-110">
                    {item.time}
                  </div>
                  <div className="relative flex-shrink-0">
                    <div className="w-16 h-16 md:w-20 md:h-20 rounded-full border border-[#800020]/10 flex items-center justify-center text-[#800020] bg-white shadow-sm group-hover:scale-110 group-hover:bg-[#800020] group-hover:text-white transition-all duration-1000 group-hover:shadow-2xl">
                      {item.icon}
                    </div>
                    {i !== 2 && (
                      <div className="hidden md:block absolute top-20 left-1/2 w-px h-32 bg-gradient-to-b from-[#800020]/20 to-transparent"></div>
                    )}
                  </div>
                  <div className="text-center md:text-left flex-1">
                    <div className="font-serif text-2xl md:text-4xl uppercase tracking-[0.1em] md:tracking-[0.2em] font-light mb-2 md:mb-4 text-[#800020]">
                      {item.title}
                    </div>
                    <div className="font-sans text-[10px] md:text-[11px] text-gray-400 uppercase tracking-[0.3em] md:tracking-[0.4em] leading-relaxed max-w-sm mx-auto md:mx-0">
                      {item.desc}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* --- ЭКРАН 4: ЛОКАЦИЯ --- */}
      <section className="relative py-32 md:py-56 px-4 md:px-6 bg-white overflow-hidden">
        <CalligraphyText
          text="ждем каждого из вас"
          className="hidden md:block top-24 right-5 text-[6vw]"
          rotate={5}
        />
        <BackgroundPaper
          className="hidden md:block bottom-[-100px] left-[-30px]"
          rotate={12}
        />

        {/* Больше цветов на экране локации */}
        <HandDrawnFlower
          className="absolute top-10 md:top-20 left-5 md:left-10 w-40 h-40 md:w-64 md:h-64 opacity-10"
          variant={2}
        />
        <HandDrawnFlower
          className="absolute top-1/3 right-[5%] w-24 h-24 md:w-32 md:h-32 opacity-8"
          variant={4}
        />
        <HandDrawnFlower
          className="absolute bottom-1/4 left-[10%] w-28 h-28 md:w-40 md:h-40 opacity-10"
          variant={5}
        />
        <HandDrawnFlower
          className="absolute bottom-10 right-10 w-32 h-32 md:w-48 md:h-48 opacity-10"
          variant={1}
        />
        <HandDrawnFlower
          className="absolute bottom-1/3 right-[5%] w-20 h-20 md:w-28 md:h-28 opacity-8"
          variant={6}
        />
        <HandDrawnFlower
          className="absolute top-[45%] left-[3%] w-24 h-24 md:w-36 md:h-36 opacity-10"
          variant={9}
        />
        <DecorativeSwirl
          className="absolute top-1/2 left-[3%] w-16 h-16 opacity-10"
          variant={1}
        />
        <DecorativeSwirl
          className="absolute bottom-[40%] right-[8%] w-20 h-20 opacity-12"
          variant={2}
        />

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 md:gap-32 items-center relative z-10">
          <Reveal direction="left">
            <div className="space-y-10 md:space-y-16">
              <h2 className="font-hand text-6xl md:text-7xl lg:text-9xl text-[#800020] leading-tight">
                Место{" "}
                <span className="highlight-text">встречи</span>
              </h2>
              <div className="space-y-8 md:space-y-12">
                <div className="flex gap-6 md:gap-10 items-start group">
                  <div className="p-4 md:p-6 bg-[#800020]/5 text-[#800020] rounded-full group-hover:bg-[#800020] group-hover:text-white transition-all duration-700 shadow-inner flex-shrink-0">
                    <MapPin
                      size={24}
                      className="md:w-8 md:h-8"
                    />
                  </div>
                  <div>
                    <h4 className="font-serif text-2xl md:text-4xl italic mb-2 md:mb-3 font-light">
                      Раменский ЗАГС
                    </h4>
                    <p className="font-sans text-[10px] md:text-[12px] uppercase tracking-[0.3em] md:tracking-[0.4em] text-gray-400">
                      г. Раменское, ул. Михалевича, 2
                    </p>
                  </div>
                </div>
                <div className="flex gap-6 md:gap-10 items-start group">
                  <div className="p-4 md:p-6 bg-[#800020]/5 text-[#800020] rounded-full group-hover:bg-[#800020] group-hover:text-white transition-all duration-700 shadow-inner flex-shrink-0">
                    <Calendar
                      size={24}
                      className="md:w-8 md:h-8"
                    />
                  </div>
                  <div>
                    <h4 className="font-serif text-2xl md:text-4xl italic mb-2 md:mb-3 font-light">
                      Суббота,{" "}
                      <span className="highlight-text text-[#800020]">
                        18 Апреля
                      </span>
                    </h4>
                    <p className="font-sans text-[10px] md:text-[12px] uppercase tracking-[0.3em] md:tracking-[0.4em] text-gray-400">
                      Торжественная часть в 11:30
                    </p>
                  </div>
                </div>
              </div>
              <a
                href="https://yandex.ru/maps/org/otdel_1_upravleniya_zags_po_ramenskomu_gorodskomu_okrugu_i_gorodskomu_okrugu_bronnitsy/1057468853/?ll=38.229047%2C55.570329&z=17"
                target="_blank"
                rel="noopener noreferrer"
                className="relative inline-block px-10 md:px-16 py-4 md:py-6 bg-[#800020] text-white font-sans text-[10px] md:text-[11px] uppercase tracking-[0.5em] md:tracking-[0.7em] overflow-hidden group shadow-2xl w-full md:w-auto text-center"
              >
                <span className="relative z-10">
                  Проложить маршрут
                </span>
                <div className="absolute inset-0 bg-black translate-y-full group-hover:translate-y-0 transition-transform duration-700"></div>
              </a>
            </div>
          </Reveal>

          <Reveal direction="zoom" delay={300}>
            <div
              className="bg-white p-3 md:p-5 shadow-[30px_30px_80px_rgba(0,0,0,0.08)] md:shadow-[50px_50px_120px_rgba(0,0,0,0.1)] rotate-2 relative group overflow-hidden cursor-pointer"
              onClick={() =>
                openLightbox(
                  "https://images.unsplash.com/photo-1735306334072-97e80c418c32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWdpc3RyeSUyMG9mZmljZSUyMGJ1aWxkaW5nJTIwZXh0ZXJpb3J8ZW58MXx8fHwxNzcwNTU0NTI4fDA&ixlib=rb-4.1.0&q=80&w=1080",
                )
              }
            >
              <HandDrawnFlower
                className="absolute -bottom-12 md:-bottom-20 -right-12 md:-right-20 w-32 h-32 md:w-56 md:h-56 opacity-30"
                variant={3}
              />
              <img
                src="https://images.unsplash.com/photo-1735306334072-97e80c418c32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWdpc3RyeSUyMG9mZmljZSUyMGJ1aWxkaW5nJTIwZXh0ZXJpb3J8ZW58MXx8fHwxNzcwNTU0NTI4fDA&ixlib=rb-4.1.0&q=80&w=1080"
                className="w-full aspect-[4/3] object-cover brightness-[1.02] contrast-[1.05] group-hover:scale-105 transition-all duration-1000"
                alt="Раменский ЗАГС"
              />
              <div className="absolute inset-0 border-[10px] md:border-[15px] border-white/10 pointer-events-none"></div>
              {/* Иконка для увеличения */}
              <div className="absolute top-3 right-3 bg-white/80 backdrop-blur-sm rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Camera className="w-4 h-4 text-[#800020]" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* --- ЭКРАН 5: RSVP --- */}
      <section className="relative py-32 md:py-56 px-4 md:px-6 bg-[#FDFCF9] overflow-hidden">
        <div className="absolute inset-0 paper-texture opacity-30 pointer-events-none"></div>
        <BackgroundPaper
          className="hidden md:block top-10 left-[15%]"
          rotate={-8}
        />
        <BackgroundPaper
          className="hidden md:block bottom-10 right-[15%]"
          rotate={10}
        />
        <AccentCircle
          className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          size="700"
        />

        {/* Больше цветов на экране RSVP */}
        <HandDrawnFlower
          className="absolute top-20 left-10 w-32 h-32 md:w-48 md:h-48 opacity-10"
          variant={2}
        />
        <HandDrawnFlower
          className="absolute bottom-20 right-10 w-24 h-24 md:w-40 md:h-40 opacity-10"
          variant={1}
        />
        <HandDrawnFlower
          className="absolute top-[40%] left-[5%] w-28 h-28 md:w-44 md:h-44 opacity-8"
          variant={7}
        />
        <HandDrawnFlower
          className="absolute bottom-[35%] right-[8%] w-20 h-20 md:w-36 md:h-36 opacity-10"
          variant={4}
        />
        <DecorativeSwirl
          className="absolute top-[55%] right-[5%] w-16 h-16 opacity-10"
          variant={3}
        />
        <DecorativeSwirl
          className="absolute bottom-[45%] left-[10%] w-20 h-20 opacity-12"
          variant={4}
        />

        <div className="max-w-3xl mx-auto relative z-10">
          <Reveal className="bg-white p-8 md:p-16 lg:p-32 shadow-[0_50px_100px_-30px_rgba(0,0,0,0.1)] md:shadow-[0_80px_150px_-40px_rgba(0,0,0,0.12)] border border-gray-50 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-transparent via-[#800020] to-transparent"></div>

            <div className="mb-10 md:mb-16 flex justify-center gap-4 md:gap-6">
              <DesignHeart className="scale-100 md:scale-125" />
              <div className="w-2 h-2 rounded-full bg-[#800020]/20 mt-2 md:mt-3"></div>
              <DesignHeart
                delay={800}
                className="scale-100 md:scale-125"
              />
            </div>

            <h2 className="font-hand text-5xl md:text-6xl lg:text-8xl text-[#800020] mb-6 md:mb-10 tracking-tight">
              Будем <span className="highlight-text">рады</span>{" "}
              вам
            </h2>
            <p className="font-serif text-xl md:text-2xl lg:text-3xl italic text-gray-400 mb-12 md:mb-20 font-light px-4">
              Просим подтвердить присутствие до{" "}
              <span className="highlight-text text-[#800020]">
                1 апреля
              </span>
            </p>

            <div className="space-y-10 md:space-y-16">
              <div className="relative group">
                <input
                  type="text"
                  placeholder="Ваше Имя и Фамилия"
                  className="w-full bg-transparent border-b border-gray-100 py-4 md:py-6 text-center font-serif text-2xl md:text-3xl lg:text-4xl focus:outline-none focus:border-[#800020] placeholder:text-gray-100 transition-all duration-700"
                />
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-px bg-[#800020] group-focus-within:w-full transition-all duration-1000"></div>
              </div>

              <div className="flex flex-col gap-4 md:gap-6">
                <button className="py-5 md:py-8 bg-[#800020] text-white font-sans text-[10px] md:text-[11px] uppercase tracking-[0.5em] md:tracking-[0.6em] hover:bg-black transition-all duration-1000 shadow-2xl shadow-[#800020]/20 relative overflow-hidden group">
                  <span className="relative z-10">
                    Подтверждаю участие
                  </span>
                  <div className="absolute inset-0 bg-white/10 translate-x-full group-hover:translate-x-0 transition-transform duration-700"></div>
                </button>
                <button className="py-5 md:py-8 border border-gray-100 text-gray-300 font-sans text-[10px] md:text-[11px] uppercase tracking-[0.5em] md:tracking-[0.6em] hover:border-gray-300 hover:text-gray-500 transition-all duration-1000">
                  К сожалению, не смогу
                </button>
              </div>
            </div>

            <div className="mt-16 md:mt-24 flex justify-center gap-8 md:gap-12 opacity-10">
              <BookOpen size={20} className="md:w-6 md:h-6" />
              <HandDrawnFlower
                className="w-6 h-6 md:w-8 md:h-8"
                variant={3}
              />
              <DesignHeart />
            </div>
          </Reveal>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-24 md:py-48 bg-white text-center relative overflow-hidden">
        <HandDrawnFlower
          className="absolute bottom-[-60px] md:bottom-[-100px] left-1/2 -translate-x-1/2 w-[400px] md:w-[600px] opacity-[0.04]"
          variant={1}
        />
        <HandDrawnFlower
          className="absolute top-10 left-10 w-32 h-32 md:w-48 md:h-48 opacity-[0.05]"
          variant={5}
        />
        <HandDrawnFlower
          className="absolute top-10 right-10 w-28 h-28 md:w-40 md:h-40 opacity-[0.05]"
          variant={7}
        />

        <Reveal direction="zoom">
          <div className="space-y-8 md:space-y-12 relative z-10 px-4">
            <div className="relative inline-block">
              <DesignHeart className="mx-auto mb-4 md:mb-6 scale-[1.2] md:scale-[1.5]" />
              <div className="absolute -inset-3 md:-inset-4 border border-[#800020]/5 rounded-full animate-ping"></div>
            </div>
            <div className="font-hand text-6xl md:text-8xl lg:text-[10rem] text-[#800020] tracking-tighter">
              До встречи!
            </div>
            <div className="flex items-center justify-center gap-6 md:gap-10">
              <div className="h-px w-16 md:w-24 bg-gradient-to-r from-transparent to-[#800020]/10"></div>
              <div className="font-sans text-[9px] md:text-[10px] uppercase tracking-[1em] md:tracking-[1.5em] text-gray-300">
                M & I • 2026
              </div>
              <div className="h-px w-16 md:w-24 bg-gradient-to-l from-transparent to-[#800020]/10"></div>
            </div>
          </div>
        </Reveal>
      </footer>
    </div>
  );
}