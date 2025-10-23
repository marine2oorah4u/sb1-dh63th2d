import { Cpu, GitBranch, CheckCircle, Database, Cloud, Zap, Calendar, Server } from 'lucide-react';

export default function ArchitectureSection() {
  const processSteps = [
    { icon: GitBranch, label: 'Content Creation', desc: 'Writing & research' },
    { icon: Cpu, label: 'Theme Application', desc: 'Formatting & styling' },
    { icon: Database, label: 'Asset Integration', desc: 'Images & media' },
    { icon: Zap, label: 'Translation', desc: 'Multi-language' },
    { icon: CheckCircle, label: 'Quality Checks', desc: 'Verification' },
    { icon: Cloud, label: 'Publishing', desc: 'Distribution' },
    { icon: Database, label: 'Archiving', desc: 'Preservation' },
  ];

  return (
    <div className="bg-gradient-to-br from-gray-50 to-gray-100 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Cpu className="w-10 h-10 text-amber-600" />
            <h2 className="text-4xl font-bold text-gray-900">How It Works</h2>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            An intelligent, automated system designed to produce high-quality educational content at scale
          </p>
        </div>

        <div className="mb-16">
          <div className="bg-white rounded-2xl p-8 shadow-xl border border-gray-200">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Intelligent Process Architecture</h3>
            <p className="text-gray-700 mb-8 text-center max-w-3xl mx-auto">
              Each educational resource flows through a sophisticated multi-stage pipeline, ensuring quality,
              accuracy, and accessibility at every step.
            </p>

            <div className="grid md:grid-cols-7 gap-4 mb-8">
              {processSteps.map((step, index) => (
                <div key={index} className="relative">
                  <div className="flex flex-col items-center">
                    <div className="w-16 h-16 rounded-full bg-amber-100 flex items-center justify-center mb-3 shadow-md">
                      <step.icon className="w-8 h-8 text-amber-600" />
                    </div>
                    <div className="text-sm font-semibold text-gray-900 text-center mb-1">{step.label}</div>
                    <div className="text-xs text-gray-500 text-center">{step.desc}</div>
                  </div>
                  {index < processSteps.length - 1 && (
                    <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-amber-300 to-amber-100 -z-10"></div>
                  )}
                </div>
              ))}
            </div>

            <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-6 border border-amber-100">
              <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <Zap className="w-5 h-5 text-amber-600" />
                Parallel Processing Power
              </h4>
              <p className="text-gray-700 text-sm leading-relaxed">
                My system runs multiple processes simultaneously, each handling different resources, subjects, and languages.
                This parallel architecture enables me to produce comprehensive educational content efficiently while maintaining
                rigorous quality standards throughout every stage of production.
              </p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200">
            <div className="flex items-center gap-3 mb-4">
              <Server className="w-8 h-8 text-amber-600" />
              <h3 className="text-xl font-bold text-gray-900">Infrastructure Requirements</h3>
            </div>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-amber-600 mt-1">•</span>
                <span>Advanced AI systems for content generation and quality assurance</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-600 mt-1">•</span>
                <span>Cloud computing infrastructure for distributed processing</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-600 mt-1">•</span>
                <span>Secure database systems for content management and archiving</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-600 mt-1">•</span>
                <span>Global CDN network for worldwide content delivery</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-600 mt-1">•</span>
                <span>Redundant backup systems for permanent preservation</span>
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200">
            <div className="flex items-center gap-3 mb-4">
              <Calendar className="w-8 h-8 text-amber-600" />
              <h3 className="text-xl font-bold text-gray-900">Production Timeline</h3>
            </div>
            <div className="space-y-4">
              <div className="border-l-4 border-amber-600 pl-4">
                <div className="font-semibold text-gray-900">Months 1-2: Foundation</div>
                <div className="text-sm text-gray-600">System setup, core content frameworks, initial translations</div>
              </div>
              <div className="border-l-4 border-amber-500 pl-4">
                <div className="font-semibold text-gray-900">Months 3-5: Acceleration</div>
                <div className="text-sm text-gray-600">Full-scale production, multi-language deployment, quality verification</div>
              </div>
              <div className="border-l-4 border-amber-400 pl-4">
                <div className="font-semibold text-gray-900">Months 6-8: Refinement</div>
                <div className="text-sm text-gray-600">Content polishing, accessibility enhancements, final reviews</div>
              </div>
              <div className="border-l-4 border-amber-300 pl-4">
                <div className="font-semibold text-gray-900">Months 9-10: Launch</div>
                <div className="text-sm text-gray-600">Public release, distribution channels, community engagement</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-xl border border-gray-200">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Technology Stack</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="bg-gradient-to-br from-amber-100 to-orange-100 rounded-xl p-6 mb-3">
                <div className="text-3xl font-bold text-amber-700">AI Systems</div>
              </div>
              <div className="text-sm text-gray-600">
                Advanced language models for content creation, translation, and quality assurance
              </div>
            </div>
            <div className="text-center">
              <div className="bg-gradient-to-br from-amber-100 to-orange-100 rounded-xl p-6 mb-3">
                <div className="text-3xl font-bold text-amber-700">Cloud Services</div>
              </div>
              <div className="text-sm text-gray-600">
                Scalable computing power and storage for processing and hosting
              </div>
            </div>
            <div className="text-center">
              <div className="bg-gradient-to-br from-amber-100 to-orange-100 rounded-xl p-6 mb-3">
                <div className="text-3xl font-bold text-amber-700">Databases</div>
              </div>
              <div className="text-sm text-gray-600">
                Robust data management systems for organization and retrieval
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
