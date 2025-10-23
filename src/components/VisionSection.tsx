import { AlertCircle, Target, BookOpen, GraduationCap, Lightbulb, Heart, Award } from 'lucide-react';
import { useTheme, getThemeClasses } from '../contexts/ThemeContext';

export default function VisionSection() {
  const { theme } = useTheme();
  const colors = getThemeClasses(theme);

  return (
    <div className={`${colors.bg} py-20`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-20">
          <div className="flex items-center justify-center gap-3 mb-6">
            <AlertCircle className={`w-10 h-10 ${colors.accent}`} />
            <h2 className={`text-4xl font-bold ${colors.text}`}>The Challenge</h2>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className={`${colors.surface} rounded-2xl p-8 mb-8 border ${colors.border}`}>
              <p className={`text-lg ${colors.textSecondary} leading-relaxed mb-6`}>
                Across the globe, billions lack access to quality educational resources in their native languages.
                Educational inequality persists not due to lack of desire to learn, but due to barriers of language,
                cost, and availability.
              </p>

              <div className="grid md:grid-cols-2 gap-6">
                <div className={`${colors.bg} rounded-xl p-6 shadow-sm`}>
                  <h3 className={`font-semibold ${colors.text} mb-3`}>Language Barriers</h3>
                  <p className={`${colors.textSecondary} text-sm`}>
                    Most educational content exists only in a handful of languages, leaving billions without access
                    to learning materials in their native tongue.
                  </p>
                </div>

                <div className={`${colors.bg} rounded-xl p-6 shadow-sm`}>
                  <h3 className={`font-semibold ${colors.text} mb-3`}>Cost Prohibitive</h3>
                  <p className={`${colors.textSecondary} text-sm`}>
                    Quality educational resources often come with hefty price tags, making them inaccessible to
                    communities that need them most.
                  </p>
                </div>

                <div className={`${colors.bg} rounded-xl p-6 shadow-sm`}>
                  <h3 className={`font-semibold ${colors.text} mb-3`}>Limited Scope</h3>
                  <p className={`${colors.textSecondary} text-sm`}>
                    Existing free resources are fragmented, incomplete, or lack the depth needed for comprehensive
                    learning across all grade levels.
                  </p>
                </div>

                <div className={`${colors.bg} rounded-xl p-6 shadow-sm`}>
                  <h3 className={`font-semibold ${colors.text} mb-3`}>Accessibility Gaps</h3>
                  <p className={`${colors.textSecondary} text-sm`}>
                    Students with special needs or disabilities often find educational materials that don't
                    accommodate their learning requirements.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-center gap-3 mb-6">
            <Target className={`w-10 h-10 ${colors.accent}`} />
            <h2 className={`text-4xl font-bold ${colors.text}`}>My Solution</h2>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className={`${colors.surface} rounded-2xl p-8 mb-12 border ${colors.border}`}>
              <p className={`text-xl ${colors.text} font-semibold leading-relaxed mb-4 text-center`}>
                My goal is to create the most comprehensive open-source education library in human history.
              </p>
              <p className={`text-lg ${colors.textSecondary} leading-relaxed text-center`}>
                Every subject. Every grade level. Every major language. Completely free, forever.
              </p>
            </div>

            <div className="space-y-8">
              <div className={`${colors.surface} rounded-2xl p-8 shadow-lg border ${colors.border}`}>
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <BookOpen className={`w-8 h-8 ${colors.accent}`} />
                  </div>
                  <div>
                    <h3 className={`text-2xl font-bold ${colors.text} mb-3`}>Global Education Library</h3>
                    <p className={`${colors.textSecondary} mb-4`}>
                      <span className={`font-semibold ${colors.text}`}>Initial target: 300M+ resources</span> covering every conceivable subject, from early childhood
                      learning through college-level coursework and beyond. <span className={`font-semibold ${colors.accent}`}>Vision: All of human knowledge.</span>
                    </p>
                    <ul className={`space-y-2 ${colors.textSecondary}`}>
                      <li className="flex items-start gap-2">
                        <span className={`${colors.accent} mt-1`}>•</span>
                        <span>Progressive grade levels from basic concepts to advanced college-level materials</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className={`${colors.accent} mt-1`}>•</span>
                        <span>Interactive learning tools including simulations, calculators, and hands-on consoles</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className={`${colors.accent} mt-1`}>•</span>
                        <span>Multiple file formats for printing, digital reading, and accessibility tools</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className={`${colors.accent} mt-1`}>•</span>
                        <span>Comprehensive coverage of STEM, humanities, arts, trades, health, and more</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>


              <div className={`${colors.surface} rounded-2xl p-8 shadow-lg border ${colors.border}`}>
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <Lightbulb className={`w-8 h-8 ${colors.accent}`} />
                  </div>
                  <div>
                    <h3 className={`text-2xl font-bold ${colors.text} mb-3`}>Translation & Cultural Adaptation</h3>
                    <p className={`${colors.textSecondary} mb-4`}>
                      Every resource translated into 20-40 major world languages, covering 95% of the global population.
                    </p>
                    <ul className={`space-y-2 ${colors.textSecondary}`}>
                      <li className="flex items-start gap-2">
                        <span className={`${colors.accent} mt-1`}>•</span>
                        <span>Culturally adapted content respecting local customs and contexts</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className={`${colors.accent} mt-1`}>•</span>
                        <span>Local history, geography, and civic education for each region</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className={`${colors.accent} mt-1`}>•</span>
                        <span>Audio versions and accessibility features for all learners</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className={`${colors.primary} rounded-2xl p-8 text-white shadow-xl`}>
                <div className="flex items-center gap-4 mb-4">
                  <Heart className="w-8 h-8" />
                  <h3 className="text-2xl font-bold">100% Free. Forever.</h3>
                </div>
                <p className="text-lg leading-relaxed mb-4">
                  All content will be released under Creative Commons CC BY 4.0 licensing, ensuring it remains free,
                  shareable, and adaptable for all nations and organizations.
                </p>
                <p className="text-white/80 italic">
                  No profit motive. No paywalls. Just universal access to knowledge for all humanity.
                </p>
              </div>

              <div className={`${colors.surface} rounded-2xl p-8 shadow-lg border ${colors.border}`}>
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <Award className={`w-8 h-8 ${colors.accent}`} />
                  </div>
                  <div>
                    <h3 className={`text-2xl font-bold ${colors.text} mb-3`}>Impact for Generations</h3>
                    <p className={`${colors.textSecondary} mb-4`}>
                      This is a single undertaking that will serve humanity for centuries to come.
                    </p>
                    <ul className={`space-y-2 ${colors.textSecondary}`}>
                      <li className="flex items-start gap-2">
                        <span className={`${colors.accent} mt-1`}>•</span>
                        <span>Break down educational barriers worldwide</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className={`${colors.accent} mt-1`}>•</span>
                        <span>Create equal learning opportunities regardless of location or income</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className={`${colors.accent} mt-1`}>•</span>
                        <span>Preserve cultural knowledge while expanding global understanding</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className={`${colors.accent} mt-1`}>•</span>
                        <span>Empower educators, students, and self-learners everywhere</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
