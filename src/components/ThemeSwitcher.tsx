import { Palette } from 'lucide-react';
import { useState } from 'react';
import { useTheme, Theme } from '../contexts/ThemeContext';

export default function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  const themes: { value: Theme; label: string; colorClass: string }[] = [
    { value: 'default', label: 'Default', colorClass: 'bg-orange-500' },
    { value: 'olive', label: 'Olive', colorClass: 'bg-green-700' },
    { value: 'autumn', label: 'Autumn', colorClass: 'bg-amber-700' },
    { value: 'burgundy', label: 'Burgundy', colorClass: 'bg-red-900' },
    { value: 'forest', label: 'Forest', colorClass: 'bg-emerald-900' },
    { value: 'dark', label: 'Dark', colorClass: 'bg-gray-800' },
  ];

  return (
    <div className="fixed top-20 right-4 z-50">
      {/* Compact button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-white/90 backdrop-blur-sm p-3 rounded-full shadow-lg hover:shadow-xl transition-all border border-gray-200"
        title="Change Theme"
      >
        <Palette className="w-5 h-5 text-gray-700" />
      </button>

      {/* Dropdown menu */}
      {isOpen && (
        <>
          {/* Backdrop for mobile */}
          <div
            className="fixed inset-0 bg-black/20 md:hidden -z-10"
            onClick={() => setIsOpen(false)}
          />

          <div className="absolute top-14 right-0 bg-white rounded-lg shadow-xl border border-gray-200 overflow-hidden min-w-[140px]">
            <div className="p-2 border-b border-gray-100">
              <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide px-2">Theme</span>
            </div>
            <div className="py-1">
              {themes.map((t) => (
                <button
                  key={t.value}
                  onClick={() => {
                    setTheme(t.value);
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-3 py-2 text-sm transition-colors ${
                    theme === t.value
                      ? 'bg-gray-100 text-gray-900 font-medium'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <div className={`w-4 h-4 rounded-full ${t.colorClass} flex-shrink-0 ${
                    theme === t.value ? 'ring-2 ring-offset-2 ring-gray-400' : ''
                  }`} />
                  <span>{t.label}</span>
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
