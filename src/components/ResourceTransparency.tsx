import { Heart, Zap, Clock, TrendingUp, Target, Repeat, Globe } from 'lucide-react';

export default function ResourceTransparency() {
  return (
    <div className="bg-gradient-to-br from-gray-50 to-white py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Target className="w-10 h-10 text-blue-600" />
            <h2 className="text-4xl font-bold text-gray-900">Resource Requirements & Timeline</h2>
          </div>
          <p className="text-lg text-gray-600">Understanding how resources affect project velocity</p>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-xl border border-gray-200 mb-8">
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 leading-relaxed mb-6">
              This project has the potential to significantly impact education accessibility worldwide. The architecture is sound, the technology is proven, and the implementation path is clear.
            </p>

            <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-lg mb-6">
              <div className="flex items-start gap-3">
                <Heart className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">Transparency First</h3>
                  <p className="text-gray-700 mb-3">
                    I'm deeply invested in this vision and believe strongly in its potential. The technical foundation is solid and the plan is executable. This isn't about making promises - it's about presenting what's possible and being clear about what it takes to get there.
                  </p>
                  <p className="text-gray-700">
                    The focus is on delivering a system that genuinely helps people learn, with quality and impact driving every decision throughout development.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 border-2 border-blue-200">
            <div className="flex items-start gap-4 mb-4">
              <div className="bg-white p-3 rounded-full">
                <Zap className="w-8 h-8 text-blue-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Resource Impact</h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Resource availability directly affects project velocity. Greater computational resources enable faster parallel processing and shorter timelines. The system architecture supports flexible scaling to match available resources.
                </p>
              </div>
            </div>
            <div className="bg-white/60 rounded-lg p-4 mt-4">
              <div className="text-sm font-semibold text-gray-700 mb-3">Key Resource Requirements:</div>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-gray-700">Cloud computing infrastructure for parallel processing</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span className="text-gray-700">AI model API access for content generation</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                  <span className="text-gray-700">Storage infrastructure for content library</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                  <span className="text-gray-700">Translation API services for multilingual support</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8 border-2 border-green-200">
            <div className="flex items-start gap-4 mb-4">
              <div className="bg-white p-3 rounded-full">
                <Clock className="w-8 h-8 text-green-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Scalable Timeline</h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  The system architecture is designed for adaptable deployment. It can scale from minimal resources up to full infrastructure capacity while maintaining quality and functionality at every level.
                </p>
              </div>
            </div>
            <div className="bg-white/60 rounded-lg p-4 mt-4">
              <div className="text-sm font-semibold text-gray-700 mb-3">Projected Timelines:</div>
              <div className="space-y-3 text-sm">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-gray-700 font-medium">Full Resource Deployment</span>
                    <span className="text-green-600 font-bold">3-6 months</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-green-500 to-emerald-600" style={{ width: '100%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-gray-700 font-medium">Moderate Resource Level</span>
                    <span className="text-blue-600 font-bold">12-18 months</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-600" style={{ width: '60%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-gray-700 font-medium">Minimal Resource Level</span>
                    <span className="text-amber-600 font-bold">24-30 months</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-amber-500 to-orange-600" style={{ width: '35%' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 border-2 border-purple-200 mb-6">
          <div className="flex items-start gap-4 mb-6">
            <div className="bg-white p-3 rounded-full">
              <Repeat className="w-8 h-8 text-purple-600" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Beyond Initial Launch</h3>
              <p className="text-gray-700 leading-relaxed">
                Once the core system is operational, the work continues in two key areas: ongoing content maintenance and expansion toward universal language coverage.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-white/70 rounded-lg p-5 border-l-4 border-purple-400">
              <div className="flex items-center gap-2 mb-3">
                <Repeat className="w-5 h-5 text-purple-600" />
                <h4 className="font-bold text-gray-900">Continuous Maintenance</h4>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed">
                After the initial content library is complete, regular updates keep material current. This includes refreshing outdated information, incorporating new discoveries, and expanding topics based on user needs and feedback.
              </p>
            </div>

            <div className="bg-white/70 rounded-lg p-5 border-l-4 border-pink-400">
              <div className="flex items-center gap-2 mb-3">
                <Globe className="w-5 h-5 text-pink-600" />
                <h4 className="font-bold text-gray-900">Universal Language Goal</h4>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed">
                The long-term vision is to eventually support every written language. Starting with 40+ major languages provides immediate global reach, while the system's architecture allows for continuous language additions over time.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 border-2 border-blue-200 mb-6">
          <div className="flex items-start gap-4">
            <div className="bg-white p-3 rounded-full">
              <TrendingUp className="w-8 h-8 text-blue-600" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Core Commitment</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                This system is built to scale with available resources. The timeline adjusts based on funding level, but the commitment to quality and educational impact remains constant. The architecture is sound, the execution plan is clear, and the potential for meaningful change is significant.
              </p>
              <div className="bg-white/70 rounded-lg p-5 border-l-4 border-blue-400">
                <p className="text-gray-700 leading-relaxed">
                  I'm invested in this vision because I can see its potential to transform education accessibility. The project is designed to be evaluated thoroughly - examine the technical approach, test the assumptions, challenge the projections. It's built to stand up to scrutiny and prove its value through clear, demonstrable results.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center bg-gradient-to-r from-blue-900 to-indigo-900 rounded-2xl p-8 text-white">
          <Target className="w-12 h-12 mx-auto mb-4 text-blue-300" />
          <p className="text-lg mb-2">
            Strong projects are built on solid foundations and clear execution plans.
          </p>
          <p className="text-blue-200">
            This one has both.
          </p>
        </div>
      </div>
    </div>
  );
}
