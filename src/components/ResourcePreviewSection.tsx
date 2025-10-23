import { useState } from 'react';
import {
  BookOpen, Beaker, Calculator, Globe, Languages, Wrench,
  Laptop, Heart, Users, Palette, Leaf, MapPin, Briefcase,
  ChevronDown, ChevronUp, Sparkles, PlayCircle, Accessibility,
  Download, Award
} from 'lucide-react';

interface Category {
  id: string;
  name: string;
  icon: any;
  description: string;
  examples: string[];
}

export default function ResourcePreviewSection() {
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);

  const categories: Category[] = [
    {
      id: 'academic',
      name: 'Core Academic Subjects',
      icon: Calculator,
      description: 'Mathematics, sciences, engineering, social sciences, humanities, and business',
      examples: ['Mathematics', 'Physical Sciences', 'Life Sciences', 'Computer Science', 'Engineering', 'Social Sciences']
    },
    {
      id: 'history',
      name: 'History & Biography',
      icon: BookOpen,
      description: 'World history, historical events, biographical information, and cultural developments',
      examples: ['World Events', 'Historical Figures', 'Ancient Civilizations', 'Modern History', 'Cultural Evolution']
    },
    {
      id: 'geography',
      name: 'Geography & Places',
      icon: MapPin,
      description: 'Physical geography, human geography, and detailed information about every location',
      examples: ['Countries', 'States & Provinces', 'Cities & Towns', 'Natural Features', 'Climate & Biomes']
    },
    {
      id: 'languages',
      name: 'Languages & Linguistics',
      icon: Languages,
      description: 'Grammar guides, vocabulary resources, pronunciation guides, and linguistic study materials',
      examples: ['Living Languages', 'Language Families', 'Writing Systems', 'Literature', 'Linguistics Theory']
    },
    {
      id: 'trades',
      name: 'Trades & Vocational Skills',
      icon: Wrench,
      description: 'Practical skills, crafts, trades, and hands-on vocational training',
      examples: ['Construction Trades', 'Culinary Arts', 'Agriculture', 'Crafts & Artisan', 'Automotive & Machinery']
    },
    {
      id: 'technology',
      name: 'Technology & Digital Skills',
      icon: Laptop,
      description: 'Software, hardware, digital literacy, and modern technology skills',
      examples: ['Software & Applications', 'Digital Media', 'IT & Networking']
    },
    {
      id: 'life-skills',
      name: 'Life Skills & Personal Development',
      icon: Heart,
      description: 'Essential life skills, wellness, finance, and personal growth',
      examples: ['Personal Finance', 'Health & Wellness', 'Home & Property', 'Relationships', 'Personal Growth']
    },
    {
      id: 'hobbies',
      name: 'Hobbies & Recreation',
      icon: Palette,
      description: 'Sports, games, arts, outdoor activities, and recreational pursuits',
      examples: ['Sports & Athletics', 'Games', 'Outdoor Activities', 'Performing Arts', 'Creative Hobbies']
    },
    {
      id: 'specialized',
      name: 'Specialized & Niche Knowledge',
      icon: Sparkles,
      description: 'Military, aviation, maritime, environmental, philosophy, and religion',
      examples: ['Military & Defense', 'Aviation & Aerospace', 'Maritime & Naval', 'Philosophy', 'Religion & Spirituality', 'Mythology & Folklore']
    },
    {
      id: 'country-specific',
      name: 'Country-Specific Content',
      icon: Globe,
      description: 'Unique cultural, historical, and educational content for every nation',
      examples: ['National Cultures', 'National Histories', 'Government & Civics', 'Regional Geography', 'Local Cuisine']
    },
    {
      id: 'species',
      name: 'Species & Natural World',
      icon: Leaf,
      description: 'Plants, animals, and living organisms with detailed information',
      examples: ['Major Plant Species', 'Major Animal Species', 'Ecosystems & Habitats', 'Conservation Biology']
    },
    {
      id: 'culture',
      name: 'Culture & Entertainment',
      icon: Users,
      description: 'Film, literature, music, visual arts, and cultural studies',
      examples: ['Film & Television', 'Literature', 'Music', 'Visual Arts']
    },
    {
      id: 'professional',
      name: 'Professional & Career Fields',
      icon: Briefcase,
      description: 'Career-specific training for thousands of professions',
      examples: ['Healthcare Professions', 'Education Careers', 'Business Professions', 'Creative Professions', 'Technical Professions']
    },
  ];

  const languages = [
    'English', 'Spanish', 'Mandarin', 'Hindi', 'Arabic', 'Portuguese',
    'Bengali', 'Russian', 'Japanese', 'French', 'German', 'Korean',
    'Italian', 'Turkish', 'Vietnamese', 'Thai', 'Polish', 'Dutch', 'Swahili', 'Indonesian'
  ];

  const toggleCategory = (categoryId: string) => {
    setExpandedCategory(expandedCategory === categoryId ? null : categoryId);
  };

  return (
    <div className="bg-gradient-to-br from-gray-50 to-gray-100 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-6">
            <BookOpen className="w-10 h-10 text-amber-600" />
            <h2 className="text-4xl font-bold text-gray-900">Resource Library Preview</h2>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A comprehensive educational ecosystem covering every major subject and skill
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12 max-w-6xl mx-auto">
          {categories.map((category) => {
            const Icon = category.icon;
            const isExpanded = expandedCategory === category.id;

            return (
              <div key={category.id} className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl transition">
                <button
                  onClick={() => toggleCategory(category.id)}
                  className="w-full p-6 text-left hover:bg-gray-50 transition"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
                        <Icon className="w-6 h-6 text-amber-600" />
                      </div>
                      {isExpanded ? (
                        <ChevronUp className="w-5 h-5 text-gray-400" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-gray-400" />
                      )}
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{category.name}</h3>
                  <p className="text-sm text-gray-600">{category.description}</p>
                </button>

                {isExpanded && (
                  <div className="px-6 pb-6 bg-gray-50">
                    <div className="flex flex-wrap gap-2">
                      {category.examples.map((example) => (
                        <span
                          key={example}
                          className="px-3 py-1 bg-amber-100 text-amber-800 rounded-lg text-xs font-medium"
                        >
                          {example}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mb-12">
          <div className="bg-white rounded-2xl p-8 shadow-xl border border-gray-200 max-w-6xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Educational Resource Features</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl">
                <PlayCircle className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                <h4 className="font-semibold text-gray-900 mb-2">Interactive Learning</h4>
                <p className="text-sm text-gray-600">
                  Hands-on simulations, calculators, and interactive consoles for active learning
                </p>
              </div>

              <div className="text-center p-6 bg-gradient-to-br from-green-50 to-green-100 rounded-xl">
                <Languages className="w-12 h-12 text-green-600 mx-auto mb-4" />
                <h4 className="font-semibold text-gray-900 mb-2">Multi-Language</h4>
                <p className="text-sm text-gray-600">
                  Every resource available in 20-40 major world languages
                </p>
              </div>

              <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl">
                <Accessibility className="w-12 h-12 text-purple-600 mx-auto mb-4" />
                <h4 className="font-semibold text-gray-900 mb-2">Accessibility</h4>
                <p className="text-sm text-gray-600">
                  Audio versions, screen reader support, and accommodations for all learners
                </p>
              </div>

              <div className="text-center p-6 bg-gradient-to-br from-amber-50 to-orange-100 rounded-xl">
                <Download className="w-12 h-12 text-amber-600 mx-auto mb-4" />
                <h4 className="font-semibold text-gray-900 mb-2">Multiple Formats</h4>
                <p className="text-sm text-gray-600">
                  PDF, EPUB, HTML, and printable versions for offline access
                </p>
              </div>

              <div className="text-center p-6 bg-gradient-to-br from-red-50 to-pink-100 rounded-xl">
                <BookOpen className="w-12 h-12 text-red-600 mx-auto mb-4" />
                <h4 className="font-semibold text-gray-900 mb-2">Grade Progression</h4>
                <p className="text-sm text-gray-600">
                  From basic concepts to college-level materials for every topic
                </p>
              </div>

              <div className="text-center p-6 bg-gradient-to-br from-teal-50 to-cyan-100 rounded-xl">
                <Award className="w-12 h-12 text-teal-600 mx-auto mb-4" />
                <h4 className="font-semibold text-gray-900 mb-2">Quality Assured</h4>
                <p className="text-sm text-gray-600">
                  Multiple review stages ensuring educational excellence
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-12">
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200 max-w-6xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Language Coverage</h3>
            <p className="text-gray-600 text-center mb-6">
              Every resource translated into the world's most spoken languages, reaching 95% of the global population
            </p>
            <div className="flex flex-wrap gap-2 justify-center">
              {languages.map((lang, index) => (
                <span key={index} className="px-4 py-2 bg-gradient-to-r from-amber-100 to-orange-100 text-amber-900 rounded-full text-sm font-medium">
                  {lang}
                </span>
              ))}
              <span className="px-4 py-2 bg-gray-200 text-gray-600 rounded-full text-sm font-medium">
                +20 more languages
              </span>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-700 to-green-600 rounded-2xl p-8 shadow-2xl text-white max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold mb-4 text-center">Example Content Structure</h3>
          <p className="text-green-100 text-center mb-6 text-sm">
            Visualizing the multi-layered approach to creating comprehensive educational resources
          </p>
          <div className="bg-white/10 backdrop-blur rounded-xl p-6">
            <div className="space-y-3 text-sm">
              <div className="font-mono">
                <span className="text-green-200">📚 Topic:</span> <span className="text-white">Photosynthesis</span>
              </div>
              <div className="font-mono ml-4">
                <span className="text-green-200">└─ 📖 Grade 3:</span> <span className="text-white">Simple introduction (10 pages)</span>
              </div>
              <div className="font-mono ml-4">
                <span className="text-green-200">└─ 📖 Grade 6:</span> <span className="text-white">Detailed explanation (25 pages)</span>
              </div>
              <div className="font-mono ml-4">
                <span className="text-green-200">└─ 📖 Grade 9:</span> <span className="text-white">Chemical processes (50 pages)</span>
              </div>
              <div className="font-mono ml-4">
                <span className="text-green-200">└─ 📖 College:</span> <span className="text-white">Advanced research (150+ pages)</span>
              </div>
              <div className="font-mono ml-4">
                <span className="text-green-200">└─ 🖥️ Interactive:</span> <span className="text-white">Virtual lab simulation</span>
              </div>
              <div className="font-mono ml-4">
                <span className="text-green-200">└─ 🌍 Languages:</span> <span className="text-white">40 translations</span>
              </div>
            </div>
          </div>
          <p className="text-green-100 text-center mt-6 text-sm italic">
            This structure repeated for every topic, across all subjects, in all languages
          </p>
        </div>
      </div>
    </div>
  );
}
