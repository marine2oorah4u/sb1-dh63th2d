import { TrendingUp, Users, Globe, DollarSign, Clock, Heart } from 'lucide-react';
import { useTheme, getThemeClasses } from '../contexts/ThemeContext';

export default function ImpactSection() {
  const { theme } = useTheme();
  const colors = getThemeClasses(theme);

  return (
    <div className={`${colors.bg} py-20`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-6">
            <TrendingUp className={`w-10 h-10 ${colors.accent}`} />
            <h2 className={`text-4xl font-bold ${colors.text}`}>Projected Impact</h2>
          </div>
          <p className={`text-xl ${colors.textSecondary} max-w-3xl mx-auto`}>
            One investment. Infinite generations of impact.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          <div className={`${colors.surface} rounded-2xl p-8 shadow-lg border ${colors.border}`}>
            <Users className={`w-12 h-12 ${colors.accent} mb-4`} />
            <div className={`text-4xl font-bold ${colors.text} mb-2`}>5+ Billion</div>
            <div className={`text-sm font-medium ${colors.text} mb-3`}>Potential Learners Reached</div>
            <div className={`text-xs ${colors.textSecondary}`}>
              Coverage across 20-40 major languages represents 95% of global population
            </div>
          </div>

          <div className={`${colors.surface} rounded-2xl p-8 shadow-lg border ${colors.border}`}>
            <Globe className={`w-12 h-12 ${colors.accent} mb-4`} />
            <div className={`text-4xl font-bold ${colors.text} mb-2`}>174+</div>
            <div className={`text-sm font-medium ${colors.text} mb-3`}>Countries Served</div>
            <div className={`text-xs ${colors.textSecondary}`}>
              Every nation gains access to comprehensive educational resources
            </div>
          </div>

          <div className={`${colors.surface} rounded-2xl p-8 shadow-lg border ${colors.border}`}>
            <DollarSign className={`w-12 h-12 ${colors.accent} mb-4`} />
            <div className={`text-4xl font-bold ${colors.text} mb-2`}>$0</div>
            <div className={`text-sm font-medium ${colors.text} mb-3`}>Cost to End Users</div>
            <div className={`text-xs ${colors.textSecondary}`}>
              100% free forever. No subscriptions, no hidden costs
            </div>
          </div>

          <div className={`${colors.surface} rounded-2xl p-8 shadow-lg border ${colors.border}`}>
            <Clock className={`w-12 h-12 ${colors.accent} mb-4`} />
            <div className={`text-4xl font-bold ${colors.text} mb-2`}>6-10</div>
            <div className={`text-sm font-medium ${colors.text} mb-3`}>Months to Completion</div>
            <div className={`text-xs ${colors.textSecondary}`}>
              Rapid production timeline with proper support and resources
            </div>
          </div>

          <div className={`${colors.surface} rounded-2xl p-8 shadow-lg border ${colors.border}`}>
            <Heart className={`w-12 h-12 ${colors.accent} mb-4`} />
            <div className={`text-4xl font-bold ${colors.text} mb-2`}>Centuries</div>
            <div className={`text-sm font-medium ${colors.text} mb-3`}>Of Lasting Impact</div>
            <div className={`text-xs ${colors.textSecondary}`}>
              A permanent resource for humanity's educational advancement
            </div>
          </div>

          <div className={`${colors.surface} rounded-2xl p-8 shadow-lg border ${colors.border}`}>
            <TrendingUp className={`w-12 h-12 ${colors.accent} mb-4`} />
            <div className={`text-4xl font-bold ${colors.text} mb-2`}>300M+</div>
            <div className={`text-sm font-medium ${colors.text} mb-3`}>Initial Resources</div>
            <div className={`text-xs ${colors.textSecondary}`}>
              Starting point toward limitless knowledge coverage
            </div>
          </div>
        </div>

        <div className={`${colors.primary} rounded-2xl p-12 shadow-2xl text-white mb-12`}>
          <h3 className="text-3xl font-bold mb-6 text-center">Breaking Down Barriers</h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-xl font-semibold mb-4 text-white/90">Educational Equity</h4>
              <ul className="space-y-3 text-white/80">
                <li className="flex items-start gap-2">
                  <span className="text-white/90 mt-1">✓</span>
                  <span>Equal access regardless of economic status</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-400 mt-1">✓</span>
                  <span>Elimination of language as a learning barrier</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-400 mt-1">✓</span>
                  <span>Support for special needs and diverse learners</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-400 mt-1">✓</span>
                  <span>Rural and remote community empowerment</span>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-xl font-semibold mb-4 text-white/90">Global Development</h4>
              <ul className="space-y-3 text-white/80">
                <li className="flex items-start gap-2">
                  <span className="text-white/90 mt-1">✓</span>
                  <span>Workforce development and skills training</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-400 mt-1">✓</span>
                  <span>Cultural preservation through local adaptation</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-400 mt-1">✓</span>
                  <span>Foundation for innovation and entrepreneurship</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-400 mt-1">✓</span>
                  <span>Peace building through shared knowledge</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className={`${colors.surface} rounded-2xl p-8 shadow-lg border ${colors.border}`}>
          <h3 className={`text-2xl font-bold ${colors.text} mb-6 text-center`}>Content Distribution Breakdown</h3>
          <p className={`text-center ${colors.textSecondary} mb-8 text-sm`}>
            Comprehensive coverage across all major subject areas
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4 text-center">
              <div className="text-xl font-bold text-blue-900 mb-1">Core Academic</div>
              <div className="text-xs text-blue-700 mb-2">Math, Science, Engineering</div>
              <div className="text-2xl font-bold text-gray-900">~50M</div>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-4 text-center">
              <div className="text-xl font-bold text-green-900 mb-1">History</div>
              <div className="text-xs text-green-700 mb-2">Events, Biography, Culture</div>
              <div className="text-2xl font-bold text-gray-900">~40M</div>
            </div>
            <div className="bg-gradient-to-br from-amber-50 to-amber-100 rounded-xl p-4 text-center">
              <div className="text-xl font-bold text-amber-900 mb-1">Geography</div>
              <div className="text-xs text-amber-700 mb-2">Places, Regions, Climate</div>
              <div className="text-2xl font-bold text-gray-900">~35M</div>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-4 text-center">
              <div className="text-xl font-bold text-purple-900 mb-1">Languages</div>
              <div className="text-xs text-purple-700 mb-2">Grammar, Literature, Writing</div>
              <div className="text-2xl font-bold text-gray-900">~30M</div>
            </div>
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-4 text-center">
              <div className="text-xl font-bold text-orange-900 mb-1">Trades</div>
              <div className="text-xs text-orange-700 mb-2">Skills, Crafts, Vocational</div>
              <div className="text-2xl font-bold text-gray-900">~20M</div>
            </div>
            <div className="bg-gradient-to-br from-cyan-50 to-cyan-100 rounded-xl p-4 text-center">
              <div className="text-xl font-bold text-cyan-900 mb-1">Technology</div>
              <div className="text-xs text-cyan-700 mb-2">Digital, Software, IT</div>
              <div className="text-2xl font-bold text-gray-900">~15M</div>
            </div>
            <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-xl p-4 text-center">
              <div className="text-xl font-bold text-red-900 mb-1">Life Skills</div>
              <div className="text-xs text-red-700 mb-2">Personal, Finance, Health</div>
              <div className="text-2xl font-bold text-gray-900">~12M</div>
            </div>
            <div className="bg-gradient-to-br from-pink-50 to-pink-100 rounded-xl p-4 text-center">
              <div className="text-xl font-bold text-pink-900 mb-1">Hobbies</div>
              <div className="text-xs text-pink-700 mb-2">Sports, Arts, Recreation</div>
              <div className="text-2xl font-bold text-gray-900">~18M</div>
            </div>
            <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-xl p-4 text-center">
              <div className="text-xl font-bold text-indigo-900 mb-1">Specialized</div>
              <div className="text-xs text-indigo-700 mb-2">Military, Aviation, Philosophy</div>
              <div className="text-2xl font-bold text-gray-900">~15M</div>
            </div>
            <div className="bg-gradient-to-br from-teal-50 to-teal-100 rounded-xl p-4 text-center">
              <div className="text-xl font-bold text-teal-900 mb-1">Country-Specific</div>
              <div className="text-xs text-teal-700 mb-2">National Culture, History</div>
              <div className="text-2xl font-bold text-gray-900">~25M</div>
            </div>
            <div className="bg-gradient-to-br from-lime-50 to-lime-100 rounded-xl p-4 text-center">
              <div className="text-xl font-bold text-lime-900 mb-1">Species</div>
              <div className="text-xs text-lime-700 mb-2">Plants, Animals, Nature</div>
              <div className="text-2xl font-bold text-gray-900">~20M</div>
            </div>
            <div className="bg-gradient-to-br from-violet-50 to-violet-100 rounded-xl p-4 text-center">
              <div className="text-xl font-bold text-violet-900 mb-1">Culture</div>
              <div className="text-xs text-violet-700 mb-2">Film, Music, Visual Arts</div>
              <div className="text-2xl font-bold text-gray-900">~15M</div>
            </div>
            <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl p-4 text-center">
              <div className="text-xl font-bold text-slate-900 mb-1">Professional</div>
              <div className="text-xs text-slate-700 mb-2">Career Training, Professions</div>
              <div className="text-2xl font-bold text-gray-900">~5M</div>
            </div>
          </div>
          <p className={`text-center ${colors.textSecondary} text-xs mt-6`}>
            Numbers are approximate and represent resources across all languages and grade levels
          </p>
        </div>
      </div>
    </div>
  );
}
