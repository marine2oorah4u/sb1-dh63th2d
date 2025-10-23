import { Shield, Target, Users, FileText } from 'lucide-react';

export default function AboutSection() {
  const milestones = [
    { phase: 'Phase 1', title: 'Foundation Setup', months: '1-2', items: ['System architecture', 'Core frameworks', 'Initial translations', 'Quality standards'] },
    { phase: 'Phase 2', title: 'Production Scale', months: '3-5', items: ['Full-scale content creation', 'Multi-language deployment', 'Interactive tools', 'Accessibility features'] },
    { phase: 'Phase 3', title: 'Refinement', months: '6-8', items: ['Content polishing', 'Cultural adaptation', 'Final quality reviews', 'Testing & optimization'] },
    { phase: 'Phase 4', title: 'Launch & Distribution', months: '9-10', items: ['Public release', 'Distribution channels', 'Community engagement', 'Documentation'] },
  ];

  return (
    <div className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">About Owlcraft</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A nonprofit initiative dedicated to democratizing education worldwide
          </p>
        </div>

        <div className="max-w-4xl mx-auto mb-16">
          <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-8 shadow-lg border border-amber-100 mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">My Mission</h3>
            <p className="text-lg text-gray-700 leading-relaxed text-center">
              Owlcraft exists to create and freely distribute the most comprehensive educational library
              in human history. I believe that access to quality education should be a universal right,
              not a privilege limited by geography, language, or economic status. Through advanced technology
              and passionate commitment, I'm working to make this vision a reality.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white rounded-xl p-6 shadow-md border border-gray-200 text-center">
              <Shield className="w-10 h-10 text-amber-600 mx-auto mb-4" />
              <h4 className="font-semibold text-gray-900 mb-2">Integrity</h4>
              <p className="text-sm text-gray-600">
                100% transparent operations with all resources dedicated to the mission
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md border border-gray-200 text-center">
              <Target className="w-10 h-10 text-amber-600 mx-auto mb-4" />
              <h4 className="font-semibold text-gray-900 mb-2">Excellence</h4>
              <p className="text-sm text-gray-600">
                Rigorous quality standards ensuring every resource meets educational excellence
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md border border-gray-200 text-center">
              <Users className="w-10 h-10 text-amber-600 mx-auto mb-4" />
              <h4 className="font-semibold text-gray-900 mb-2">Inclusivity</h4>
              <p className="text-sm text-gray-600">
                Designed for all learners regardless of ability, language, or background
              </p>
            </div>
          </div>
        </div>

        <div className="mb-16">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Development Roadmap</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {milestones.map((milestone, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg border-2 border-amber-200">
                <div className="text-amber-600 font-bold text-sm mb-2">{milestone.phase}</div>
                <h4 className="font-bold text-gray-900 mb-2">{milestone.title}</h4>
                <div className="text-sm text-gray-500 mb-4">Months {milestone.months}</div>
                <ul className="space-y-2">
                  {milestone.items.map((item, i) => (
                    <li key={i} className="text-sm text-gray-600 flex items-start gap-2">
                      <span className="text-amber-600 mt-0.5">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-8 shadow-2xl text-white mb-12">
          <div className="flex items-center gap-3 mb-6">
            <FileText className="w-8 h-8 text-amber-400" />
            <h3 className="text-2xl font-bold">Transparency Commitment</h3>
          </div>
          <div className="space-y-4 text-gray-300">
            <div className="flex items-start gap-3">
              <span className="text-amber-400 font-bold">•</span>
              <p>
                <span className="font-semibold text-white">Open Source:</span> All content released under Creative Commons CC BY 4.0,
                ensuring it remains free and accessible forever
              </p>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-amber-400 font-bold">•</span>
              <p>
                <span className="font-semibold text-white">Financial Accountability:</span> Regular public reports on resource
                usage, progress milestones, and production metrics
              </p>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-amber-400 font-bold">•</span>
              <p>
                <span className="font-semibold text-white">Community Feedback:</span> Open channels for educators, learners,
                and communities to provide input and suggestions
              </p>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-amber-400 font-bold">•</span>
              <p>
                <span className="font-semibold text-white">Progress Tracking:</span> Public dashboard showing production
                progress, languages completed, and resources available
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
