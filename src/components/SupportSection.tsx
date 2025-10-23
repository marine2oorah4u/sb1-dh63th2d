import { HandHeart, Sparkles, Building2, Server, Cloud, CheckCircle2, Lightbulb, Heart } from 'lucide-react';

export default function SupportSection() {
  return (
    <div className="bg-gradient-to-br from-amber-50 via-orange-50 to-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-6">
            <HandHeart className="w-10 h-10 text-amber-600" />
            <h2 className="text-4xl font-bold text-gray-900">Support This Mission</h2>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Help create the world's most comprehensive free education library through AI-powered automation
          </p>
        </div>

        <div className="max-w-4xl mx-auto mb-16">
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl p-8 shadow-xl border-2 border-blue-200 mb-8">
            <div className="flex items-center gap-3 mb-6">
              <Lightbulb className="w-8 h-8 text-blue-600" />
              <h3 className="text-2xl font-bold text-gray-900">How This Works</h3>
            </div>
            <div className="space-y-4 text-gray-700">
              <p className="leading-relaxed">
                This entire project relies on <strong>AI automation</strong> to create and process educational content at massive scale.
                I will use advanced AI systems to generate, translate, format, and quality-check all educational resources.
              </p>
              <p className="leading-relaxed">
                <strong>I am not seeking personal profit.</strong> The support needed goes entirely toward AI API access and cloud infrastructure
                to power the automated content creation system. Once the initial library is complete, the ongoing costs would be minimal
                (primarily hosting and storage), which I expect could be sustainably funded through donations or grants from those who
                benefit from the free resources.
              </p>
              <p className="leading-relaxed">
                This is a <strong>one-time intensive creation phase</strong> (6-10 months) using AI assistance, after which an
                initial library of 300M+ resources will exist, with unlimited potential for expansion. All resources freely available forever.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-xl border-2 border-amber-200 mb-8">
            <div className="flex items-center gap-3 mb-6">
              <Sparkles className="w-8 h-8 text-amber-600" />
              <h3 className="text-2xl font-bold text-gray-900">What's Needed</h3>
            </div>

            <div className="space-y-6">
              <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-6">
                <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-amber-600" />
                  AI API Access & Credits
                </h4>
                <p className="text-gray-700 mb-3">
                  Access to advanced AI systems for automated content generation, translation, and quality assurance.
                  This is the primary resource needed to execute the vision at scale.
                </p>
                <ul className="text-sm text-gray-600 space-y-1 ml-6">
                  <li>• Automated content creation across all subjects and grade levels</li>
                  <li>• AI-powered translation into 20-40 major languages</li>
                  <li>• Automated quality checks and content refinement</li>
                  <li>• Interactive learning tool generation</li>
                </ul>
              </div>

              <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-6">
                <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <Cloud className="w-5 h-5 text-blue-600" />
                  Cloud Infrastructure & Computing
                </h4>
                <p className="text-gray-700 mb-3">
                  Due to the massive workload of processing millions of resources, cloud services are essential for
                  running thousands of parallel processes simultaneously. This dramatically reduces the timeline from
                  decades to months.
                </p>
                <ul className="text-sm text-gray-600 space-y-1 ml-6">
                  <li>• High-performance cloud computing for parallel processing (20k-100k+ processes)</li>
                  <li>• Scalable infrastructure that can handle massive throughput</li>
                  <li>• Distributed processing across multiple regions for efficiency</li>
                  <li>• Automated workflow orchestration and monitoring</li>
                </ul>
              </div>

              <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6">
                <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <Server className="w-5 h-5 text-green-600" />
                  Storage & Distribution Infrastructure
                </h4>
                <p className="text-gray-700 mb-3">
                  Secure storage and global distribution systems to preserve and deliver content worldwide.
                </p>
                <ul className="text-sm text-gray-600 space-y-1 ml-6">
                  <li>• Secure database systems for content management</li>
                  <li>• Global CDN for fast worldwide distribution</li>
                  <li>• Redundant backup systems for permanent preservation</li>
                  <li>• Archive services ensuring content survives indefinitely</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-8 shadow-2xl text-white mb-8">
            <h3 className="text-2xl font-bold mb-6 text-center">Why Support This Mission</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-amber-400 flex-shrink-0 mt-1" />
                <div>
                  <div className="font-semibold mb-1">No Personal Profit</div>
                  <div className="text-sm text-gray-300">All support goes directly to AI access and infrastructure. I'm not seeking personal compensation.</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-amber-400 flex-shrink-0 mt-1" />
                <div>
                  <div className="font-semibold mb-1">Forever Free & Open</div>
                  <div className="text-sm text-gray-300">All content released under open license. No paywalls, advertisements, or restrictions, ever.</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-amber-400 flex-shrink-0 mt-1" />
                <div>
                  <div className="font-semibold mb-1">One-Time Creation Phase</div>
                  <div className="text-sm text-gray-300">6-10 months of AI-powered creation produces content that serves humanity for generations.</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-amber-400 flex-shrink-0 mt-1" />
                <div>
                  <div className="font-semibold mb-1">Sustainable Future</div>
                  <div className="text-sm text-gray-300">Once created, ongoing costs are minimal. Future donations can easily sustain hosting and storage.</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-amber-400 flex-shrink-0 mt-1" />
                <div>
                  <div className="font-semibold mb-1">Global Impact</div>
                  <div className="text-sm text-gray-300">Your support helps provide free education to 5+ billion people worldwide.</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-amber-400 flex-shrink-0 mt-1" />
                <div>
                  <div className="font-semibold mb-1">World-Changing Potential</div>
                  <div className="text-sm text-gray-300">Break down educational barriers and create opportunities for all, regardless of location or resources.</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg border-2 border-gray-200">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Heart className="w-6 h-6 text-red-500" />
              <h3 className="text-xl font-bold text-gray-900">A Personal Note</h3>
            </div>
            <p className="text-gray-700 leading-relaxed text-center max-w-2xl mx-auto">
              I truly believe this project can change the world. I'm not looking for personal gain—I'm asking for help
              to fund the AI and infrastructure needed for the initial creation. Once complete, I expect the community
              who benefits from these free resources will gladly help sustain the minimal ongoing costs. This is about
              creating something monumental that will serve humanity forever. Your support in this initial phase makes
              it all possible.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
