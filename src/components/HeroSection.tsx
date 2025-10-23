import { Feather, Globe, BookOpen, Users, ArrowDown, GraduationCap } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useTheme, getThemeClasses } from '../contexts/ThemeContext';

interface HeroSectionProps {
  onNavigate: (section: string) => void;
}

export default function HeroSection({ onNavigate }: HeroSectionProps) {
  const { theme } = useTheme();
  const colors = getThemeClasses(theme);

  const [counts, setCounts] = useState({
    languages: 0,
    learners: 0,
  });

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const interval = duration / steps;

    const targets = {
      languages: 40,
      learners: 5,
    };

    let step = 0;
    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      setCounts({
        languages: Math.floor(targets.languages * progress),
        learners: Math.floor(targets.learners * progress),
      });

      if (step >= steps) {
        setCounts(targets);
        clearInterval(timer);
      }
    }, interval);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className={`relative min-h-screen flex items-center justify-center ${colors.bg}`}>
      <div className="absolute inset-0 overflow-hidden">
        <div className={`absolute top-20 left-10 w-72 h-72 ${colors.accentBg} rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse`}></div>
        <div className={`absolute bottom-20 right-10 w-72 h-72 ${colors.accentBg} rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-1000`}></div>
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="flex justify-center mb-8 animate-bounce-slow">
          <div className="relative">
            <div className={`absolute inset-0 ${colors.accentBg} rounded-full blur-2xl opacity-30`}></div>
            <Feather className={`relative w-24 h-24 ${colors.accent}`} strokeWidth={1.5} />
          </div>
        </div>

        <h1 className={`text-5xl sm:text-6xl lg:text-7xl font-bold ${colors.text} mb-6 leading-tight`}>
          Owlcraft
        </h1>

        <p className={`text-2xl sm:text-3xl lg:text-4xl font-semibold ${colors.accent} mb-8`}>
          Free Knowledge for All Humanity
        </p>

        <p className={`text-lg sm:text-xl ${colors.textSecondary} max-w-3xl mx-auto mb-12 leading-relaxed`}>
          Building the world's most comprehensive open-source education library.
          Every subject, every grade level, every language. Accessible to everyone, forever.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12 max-w-6xl mx-auto">
          <div className={`${colors.surface} rounded-2xl p-6 shadow-lg transform transition hover:scale-105 border ${colors.border}`}>
            <BookOpen className={`w-12 h-12 ${colors.accent} mx-auto mb-4`} />
            <div className={`text-4xl font-bold ${colors.text} mb-2`}>Limitless</div>
            <div className={`text-sm ${colors.textSecondary} font-medium`}>Resources</div>
          </div>

          <div className={`${colors.surface} rounded-2xl p-6 shadow-lg transform transition hover:scale-105 border ${colors.border}`}>
            <Globe className={`w-12 h-12 ${colors.accent} mx-auto mb-4`} />
            <div className={`text-4xl font-bold ${colors.text} mb-2`}>{counts.languages}+</div>
            <div className={`text-sm ${colors.textSecondary} font-medium`}>Major Languages</div>
          </div>

          <div className={`${colors.surface} rounded-2xl p-6 shadow-lg transform transition hover:scale-105 border ${colors.border}`}>
            <Users className={`w-12 h-12 ${colors.accent} mx-auto mb-4`} />
            <div className={`text-4xl font-bold ${colors.text} mb-2`}>{counts.learners}B+</div>
            <div className={`text-sm ${colors.textSecondary} font-medium`}>Potential Learners</div>
          </div>

          <div className={`${colors.surface} rounded-2xl p-6 shadow-lg transform transition hover:scale-105 border ${colors.border}`}>
            <GraduationCap className={`w-12 h-12 ${colors.accent} mx-auto mb-4`} />
            <div className={`text-4xl font-bold ${colors.text} mb-2`}>All of Human</div>
            <div className={`text-sm ${colors.textSecondary} font-medium`}>Knowledge</div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={() => onNavigate('vision')}
            className={`px-8 py-4 ${colors.primary} text-white font-semibold rounded-full ${colors.primaryHover} transition shadow-lg hover:shadow-xl transform hover:scale-105`}
          >
            Explore My Vision
          </button>
          <button
            onClick={() => onNavigate('support')}
            className={`px-8 py-4 ${colors.bg} ${colors.accent} font-semibold rounded-full border-2 ${colors.border} ${colors.surfaceHover} transition shadow-lg hover:shadow-xl transform hover:scale-105`}
          >
            Support This Mission
          </button>
        </div>

        <div className="mt-16 animate-bounce">
          <ArrowDown className={`w-8 h-8 ${colors.textSecondary} mx-auto`} />
        </div>
      </div>
    </div>
  );
}
