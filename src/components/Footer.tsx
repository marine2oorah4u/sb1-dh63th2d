import { Feather, Heart } from 'lucide-react';

interface FooterProps {
  onNavigate: (section: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Feather className="w-8 h-8 text-amber-400" />
              <span className="text-xl font-bold">Owlcraft</span>
            </div>
            <p className="text-gray-400 text-sm">
              Building the world's most comprehensive free education library for all humanity.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Project</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <button onClick={() => onNavigate('vision')} className="hover:text-amber-400 transition">
                  My Vision
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('architecture')} className="hover:text-amber-400 transition">
                  How It Works
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('impact')} className="hover:text-amber-400 transition">
                  Impact
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-amber-400 transition">
                  About
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Get Involved</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <button onClick={() => onNavigate('support')} className="hover:text-amber-400 transition">
                  Support
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contact')} className="hover:text-amber-400 transition">
                  Contact
                </button>
              </li>
              <li>
                <button className="hover:text-amber-400 transition">
                  Partnership Opportunities
                </button>
              </li>
              <li>
                <button className="hover:text-amber-400 transition">
                  Volunteer
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <button className="hover:text-amber-400 transition">
                  Grant Proposal
                </button>
              </li>
              <li>
                <button className="hover:text-amber-400 transition">
                  Progress Updates
                </button>
              </li>
              <li>
                <button className="hover:text-amber-400 transition">
                  FAQ
                </button>
              </li>
              <li>
                <button className="hover:text-amber-400 transition">
                  Documentation
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm text-gray-400">
              © 2025 Owlcraft. Open source education for all humanity.
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <span>Made with</span>
              <Heart className="w-4 h-4 text-red-500 fill-current" />
              <span>for a better world</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
