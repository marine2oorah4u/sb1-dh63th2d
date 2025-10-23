import { Mail, Phone, Target } from 'lucide-react';

export default function ContactSection() {
  return (
    <div className="bg-gradient-to-br from-gray-900 to-gray-800 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Target className="w-10 h-10 text-amber-400" />
            <h2 className="text-4xl font-bold text-white">Let's Make This Real</h2>
          </div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-4">
            This is a huge project with the potential to genuinely change the world. I truly believe providing free,
            comprehensive education to everyone can create massive positive impact for generations to come.
          </p>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto mb-8">
            If you're interested in supporting this mission or would like to learn more, I'd be grateful for the opportunity to connect.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-white/10 backdrop-blur rounded-2xl p-12 border border-white/20 text-center">
            <h3 className="text-2xl font-bold text-white mb-8">Contact Information</h3>
            <div className="space-y-6">
              <div className="flex items-center justify-center gap-4">
                <div className="p-3 bg-amber-500/20 rounded-lg">
                  <Mail className="w-6 h-6 text-amber-400" />
                </div>
                <div className="text-left">
                  <div className="text-sm text-gray-400">Email</div>
                  <a href="mailto:eddiestatkeviciute@outlook.com" className="text-xl text-white hover:text-amber-400 transition">
                    eddiestatkeviciute@outlook.com
                  </a>
                </div>
              </div>

              <div className="flex items-center justify-center gap-4">
                <div className="p-3 bg-amber-500/20 rounded-lg">
                  <Phone className="w-6 h-6 text-amber-400" />
                </div>
                <div className="text-left">
                  <div className="text-sm text-gray-400">Phone / WhatsApp</div>
                  <a href="tel:+16167197621" className="text-xl text-white hover:text-amber-400 transition">
                    616-719-7621
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-white/20">
              <p className="text-gray-300 leading-relaxed">
                I'm happy to discuss the technical details, answer any questions you may have, or explore how this vision
                could become reality with the right support. Every conversation helps move this mission forward.
              </p>
            </div>
          </div>

          <div className="mt-12 bg-gradient-to-r from-amber-500 to-orange-500 rounded-2xl p-8 text-white text-center">
            <h3 className="text-2xl font-bold mb-4">This Demo Shows What's Possible</h3>
            <p className="text-lg text-amber-50 leading-relaxed">
              You've seen the vision, the scope, and the execution plan. With the right support and resources, this can move from concept to reality. Let's build something that serves humanity for generations.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
