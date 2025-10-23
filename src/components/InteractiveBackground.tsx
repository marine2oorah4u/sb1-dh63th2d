import { useTheme } from '../contexts/ThemeContext';

export default function InteractiveBackground() {
  const { theme } = useTheme();

  console.log('Current theme:', theme);

  const getThemeColors = () => {
    switch (theme) {
      case 'olive':
        return {
          sky1: '#F0FDF4',
          sky2: '#ECFCCB',
          mountain1: '#BBF7D0',
          mountain2: '#86EFAC',
          mountain3: '#4ADE80',
          sun: '#FDE047',
          sunCore: '#FACC15',
        };
      case 'dark':
        return {
          sky1: '#1F2937',
          sky2: '#111827',
          mountain1: '#374151',
          mountain2: '#4B5563',
          mountain3: '#6B7280',
          sun: '#9CA3AF',
          sunCore: '#6B7280',
        };
      case 'midnight':
        return {
          sky1: '#1E3A8A',
          sky2: '#312E81',
          mountain1: '#3B82F6',
          mountain2: '#60A5FA',
          mountain3: '#93C5FD',
          sun: '#DBEAFE',
          sunCore: '#BFDBFE',
        };
      case 'ocean':
        return {
          sky1: '#ECFEFF',
          sky2: '#CFFAFE',
          mountain1: '#A5F3FC',
          mountain2: '#67E8F9',
          mountain3: '#22D3EE',
          sun: '#FEF08A',
          sunCore: '#FDE047',
        };
      default:
        return {
          sky1: '#E0F2FE',
          sky2: '#FEF3C7',
          mountain1: '#BFDBFE',
          mountain2: '#A5B4FC',
          mountain3: '#93C5FD',
          sun: '#FEF3C7',
          sunCore: '#FDE68A',
        };
    }
  };

  const colors = getThemeColors();
  const isDark = theme === 'dark' || theme === 'midnight';

  const skyId = `skyGradient-${theme}`;
  const mountain1Id = `mountainGradient1-${theme}`;
  const mountain2Id = `mountainGradient2-${theme}`;
  const mountain3Id = `mountainGradient3-${theme}`;

  return (
    <div className="fixed inset-0 pointer-events-none z-0 transition-all duration-500">
      <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id={skyId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" style={{ stopColor: colors.sky1, stopOpacity: isDark ? 1 : 0.3 }} />
            <stop offset="100%" style={{ stopColor: colors.sky2, stopOpacity: isDark ? 1 : 0.2 }} />
          </linearGradient>
          <linearGradient id={mountain1Id} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" style={{ stopColor: colors.mountain1, stopOpacity: isDark ? 0.5 : 0.3 }} />
            <stop offset="100%" style={{ stopColor: colors.mountain1, stopOpacity: isDark ? 0.3 : 0.15 }} />
          </linearGradient>
          <linearGradient id={mountain2Id} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" style={{ stopColor: colors.mountain2, stopOpacity: isDark ? 0.4 : 0.2 }} />
            <stop offset="100%" style={{ stopColor: colors.mountain2, stopOpacity: isDark ? 0.2 : 0.1 }} />
          </linearGradient>
          <linearGradient id={mountain3Id} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" style={{ stopColor: colors.mountain3, stopOpacity: isDark ? 0.3 : 0.15 }} />
            <stop offset="100%" style={{ stopColor: colors.mountain3, stopOpacity: isDark ? 0.15 : 0.08 }} />
          </linearGradient>
        </defs>

        <rect width="100%" height="100%" fill={`url(#${skyId})`} />

        <path
          d="M 0 70% Q 25% 50%, 50% 65% T 100% 70% L 100% 100% L 0 100% Z"
          fill={`url(#${mountain3Id})`}
        />

        <path
          d="M 0 75% Q 20% 60%, 40% 70% T 80% 75% L 100% 75% L 100% 100% L 0 100% Z"
          fill={`url(#${mountain2Id})`}
        />

        <path
          d="M 0 80% Q 30% 65%, 60% 78% T 100% 82% L 100% 100% L 0 100% Z"
          fill={`url(#${mountain1Id})`}
        />

        <ellipse cx="15%" cy="20%" rx="8%" ry="4%" fill="white" opacity="0.15" />
        <ellipse cx="18%" cy="22%" rx="6%" ry="3%" fill="white" opacity="0.12" />

        <ellipse cx="70%" cy="15%" rx="10%" ry="5%" fill="white" opacity="0.1" />
        <ellipse cx="75%" cy="17%" rx="7%" ry="4%" fill="white" opacity="0.08" />

        <ellipse cx="40%" cy="30%" rx="12%" ry="6%" fill="white" opacity="0.08" />
        <ellipse cx="45%" cy="32%" rx="9%" ry="5%" fill="white" opacity="0.06" />

        <g opacity={isDark ? 0.15 : 0.08}>
          <line x1="85%" y1="10%" x2="75%" y2="30%" stroke={colors.sunCore} strokeWidth="1" />
          <line x1="88%" y1="12%" x2="78%" y2="32%" stroke={colors.sunCore} strokeWidth="1" />
          <line x1="90%" y1="15%" x2="82%" y2="35%" stroke={colors.sunCore} strokeWidth="1" />
        </g>

        <circle cx="85%" cy="12%" r="4%" fill={colors.sun} opacity="0.4" />
        <circle cx="85%" cy="12%" r="3%" fill={colors.sunCore} opacity="0.3" />

        <g opacity="0.1">
          <circle cx="10%" cy="85%" r="2%" fill={colors.mountain2} />
          <circle cx="12%" cy="88%" r="1.5%" fill={colors.mountain2} />
          <circle cx="90%" cy="82%" r="1.8%" fill={colors.mountain1} />
          <circle cx="92%" cy="86%" r="1.3%" fill={colors.mountain1} />
        </g>
      </svg>
    </div>
  );
}
