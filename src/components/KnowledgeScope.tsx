import { useState } from 'react';
import {
  BookOpen, Beaker, Calculator, Globe, Languages, Wrench,
  Laptop, Heart, Users, Palette, Leaf, MapPin, Briefcase,
  ChevronDown, ChevronUp, Infinity, Sparkles
} from 'lucide-react';

interface Category {
  id: string;
  name: string;
  icon: any;
  conservative: number;
  comprehensive: number;
  description: string;
  subcategories: {
    name: string;
    count: string;
    examples: string;
  }[];
}

const categories: Category[] = [
  {
    id: 'academic',
    name: 'Core Academic Subjects',
    icon: Calculator,
    conservative: 150000,
    comprehensive: 200000,
    description: 'Mathematics, sciences, engineering, social sciences, humanities, and business',
    subcategories: [
      { name: 'Mathematics', count: '5,000 topics', examples: 'From basic arithmetic to advanced topology' },
      { name: 'Physical Sciences', count: '8,000 topics', examples: 'Physics, chemistry, astronomy' },
      { name: 'Life Sciences', count: '20,000 topics', examples: 'Biology, ecology, neuroscience' },
      { name: 'Computer Science', count: '10,000 topics', examples: 'Programming, AI, cybersecurity' },
      { name: 'Engineering', count: '15,000 topics', examples: 'Civil, mechanical, electrical, aerospace' },
      { name: 'Social Sciences', count: '8,000 topics', examples: 'Psychology, sociology, economics' },
    ]
  },
  {
    id: 'history',
    name: 'History & Biography',
    icon: BookOpen,
    conservative: 150000,
    comprehensive: 500000,
    description: 'World history, historical events, biographical information, and cultural developments',
    subcategories: [
      { name: 'World Events', count: '100,000+ events', examples: 'Wars, treaties, revolutions, movements' },
      { name: 'Historical Figures', count: 'Millions', examples: 'Leaders, scientists, artists, activists' },
      { name: 'Ancient Civilizations', count: '5,000 topics', examples: 'Egypt, Rome, China, Maya, etc.' },
      { name: 'Modern History', count: '20,000 topics', examples: '19th-21st century developments' },
      { name: 'Cultural Evolution', count: '10,000 topics', examples: 'Art movements, social changes' },
    ]
  },
  {
    id: 'geography',
    name: 'Geography & Places',
    icon: MapPin,
    conservative: 500000,
    comprehensive: 750000,
    description: 'Physical geography, human geography, and detailed information about every location',
    subcategories: [
      { name: 'Countries', count: '195 countries', examples: 'Full profiles with history, culture, systems' },
      { name: 'States & Provinces', count: '5,000+ regions', examples: 'Local government, geography, economy' },
      { name: 'Cities & Towns', count: '100,000+ locations', examples: 'Major cities to small villages' },
      { name: 'Natural Features', count: '50,000+ sites', examples: 'Mountains, rivers, landmarks' },
      { name: 'Climate & Biomes', count: '5,000 topics', examples: 'Weather patterns, ecosystems' },
    ]
  },
  {
    id: 'languages',
    name: 'Languages & Linguistics',
    icon: Languages,
    conservative: 350000,
    comprehensive: 500000,
    description: 'Grammar guides, vocabulary resources, pronunciation guides, and linguistic study materials',
    subcategories: [
      { name: 'Living Languages', count: '7,000 languages', examples: 'Grammar, vocabulary, pronunciation' },
      { name: 'Language Families', count: '200+ families', examples: 'Indo-European, Sino-Tibetan, etc.' },
      { name: 'Writing Systems', count: '300+ systems', examples: 'Alphabets, logographic, syllabaries' },
      { name: 'Literature', count: '50,000+ works', examples: 'Classic and contemporary literature' },
      { name: 'Linguistics Theory', count: '2,000 topics', examples: 'Phonetics, syntax, semantics' },
    ]
  },
  {
    id: 'trades',
    name: 'Trades & Vocational Skills',
    icon: Wrench,
    conservative: 30000,
    comprehensive: 50000,
    description: 'Practical skills, crafts, trades, and hands-on vocational training',
    subcategories: [
      { name: 'Construction Trades', count: '2,000 topics', examples: 'Carpentry, plumbing, electrical' },
      { name: 'Culinary Arts', count: '10,000 topics', examples: 'Techniques, recipes, cuisines' },
      { name: 'Agriculture', count: '5,000 topics', examples: 'Farming, animal husbandry, cultivation' },
      { name: 'Crafts & Artisan', count: '3,000 topics', examples: 'Woodworking, pottery, textiles' },
      { name: 'Automotive & Machinery', count: '2,000 topics', examples: 'Repair, maintenance, operation' },
    ]
  },
  {
    id: 'technology',
    name: 'Technology & Digital Skills',
    icon: Laptop,
    conservative: 10000,
    comprehensive: 15000,
    description: 'Software, hardware, digital literacy, and modern technology skills',
    subcategories: [
      { name: 'Software & Applications', count: '5,000 topics', examples: 'Operating systems, productivity tools' },
      { name: 'Digital Media', count: '3,000 topics', examples: 'Content creation, editing, production' },
      { name: 'IT & Networking', count: '2,000 topics', examples: 'Systems administration, security' },
    ]
  },
  {
    id: 'life-skills',
    name: 'Life Skills & Personal Development',
    icon: Heart,
    conservative: 6000,
    comprehensive: 10000,
    description: 'Essential life skills, wellness, finance, and personal growth',
    subcategories: [
      { name: 'Personal Finance', count: '500 topics', examples: 'Budgeting, investing, taxes' },
      { name: 'Health & Wellness', count: '2,000 topics', examples: 'Fitness, nutrition, mental health' },
      { name: 'Home & Property', count: '1,000 topics', examples: 'Maintenance, gardening, organization' },
      { name: 'Relationships', count: '500 topics', examples: 'Communication, parenting, family' },
      { name: 'Personal Growth', count: '1,000 topics', examples: 'Productivity, leadership, habits' },
    ]
  },
  {
    id: 'hobbies',
    name: 'Hobbies & Recreation',
    icon: Palette,
    conservative: 25000,
    comprehensive: 40000,
    description: 'Sports, games, arts, outdoor activities, and recreational pursuits',
    subcategories: [
      { name: 'Sports & Athletics', count: '10,000 topics', examples: '500+ sports, techniques, training' },
      { name: 'Games', count: '5,000 topics', examples: 'Board games, card games, strategy' },
      { name: 'Outdoor Activities', count: '2,000 topics', examples: 'Camping, hiking, fishing' },
      { name: 'Performing Arts', count: '3,000 topics', examples: 'Theater, dance, music performance' },
      { name: 'Creative Hobbies', count: '3,000 topics', examples: 'Art, photography, writing' },
    ]
  },
  {
    id: 'specialized',
    name: 'Specialized & Niche Knowledge',
    icon: Sparkles,
    conservative: 25000,
    comprehensive: 35000,
    description: 'Military, aviation, maritime, environmental, philosophy, and religion',
    subcategories: [
      { name: 'Military & Defense', count: '5,000 topics', examples: 'History, strategy, technology' },
      { name: 'Aviation & Aerospace', count: '3,000 topics', examples: 'Flight, navigation, space' },
      { name: 'Maritime & Naval', count: '2,000 topics', examples: 'Sailing, navigation, marine biology' },
      { name: 'Philosophy', count: '2,000 topics', examples: 'Ethics, logic, metaphysics' },
      { name: 'Religion & Spirituality', count: '5,000 topics', examples: 'World religions, theology' },
      { name: 'Mythology & Folklore', count: '3,000 topics', examples: 'Myths, legends, tales' },
    ]
  },
  {
    id: 'country-specific',
    name: 'Country-Specific Content',
    icon: Globe,
    conservative: 500000,
    comprehensive: 1365000,
    description: 'Unique cultural, historical, and educational content for every nation',
    subcategories: [
      { name: 'National Cultures', count: '195 countries × 500', examples: 'Arts, traditions, customs' },
      { name: 'National Histories', count: '195 countries × 2,000', examples: 'Local historical events' },
      { name: 'Government & Civics', count: '195 countries × 200', examples: 'Political systems, laws' },
      { name: 'Regional Geography', count: '195 countries × 100', examples: 'Local landmarks, regions' },
      { name: 'Local Cuisine', count: '195 countries × 200', examples: 'Traditional dishes, methods' },
    ]
  },
  {
    id: 'species',
    name: 'Species & Natural World',
    icon: Leaf,
    conservative: 300000,
    comprehensive: 500000,
    description: 'Plants, animals, and living organisms with detailed information',
    subcategories: [
      { name: 'Major Plant Species', count: '25,000 species', examples: 'Characteristics, cultivation, uses' },
      { name: 'Major Animal Species', count: '25,000 species', examples: 'Behavior, habitat, conservation' },
      { name: 'Ecosystems & Habitats', count: '1,000 types', examples: 'Forests, oceans, deserts' },
      { name: 'Conservation Biology', count: '2,000 topics', examples: 'Endangered species, protection' },
    ]
  },
  {
    id: 'culture',
    name: 'Culture & Entertainment',
    icon: Users,
    conservative: 200000,
    comprehensive: 300000,
    description: 'Film, literature, music, visual arts, and cultural studies',
    subcategories: [
      { name: 'Film & Television', count: '100,000 topics', examples: 'History, theory, production' },
      { name: 'Literature', count: '50,000 topics', examples: 'Works, authors, movements' },
      { name: 'Music', count: '30,000 topics', examples: 'Genres, composers, theory' },
      { name: 'Visual Arts', count: '20,000 topics', examples: 'Art history, techniques, artists' },
    ]
  },
  {
    id: 'professional',
    name: 'Professional & Career Fields',
    icon: Briefcase,
    conservative: 10000,
    comprehensive: 15000,
    description: 'Career-specific training for thousands of professions',
    subcategories: [
      { name: 'Healthcare Professions', count: '1,000 careers', examples: 'Medical, nursing, therapy' },
      { name: 'Education Careers', count: '500 careers', examples: 'Teaching, administration, counseling' },
      { name: 'Business Professions', count: '2,000 careers', examples: 'Management, finance, marketing' },
      { name: 'Creative Professions', count: '1,000 careers', examples: 'Design, media, entertainment' },
      { name: 'Technical Professions', count: '1,500 careers', examples: 'Engineering, IT, skilled trades' },
    ]
  },
];

export default function KnowledgeScope() {
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set());
  const [showComprehensive, setShowComprehensive] = useState(false);

  const toggleCategory = (id: string) => {
    const newExpanded = new Set(expandedCategories);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedCategories(newExpanded);
  };

  const totalConservative = categories.reduce((sum, cat) => sum + cat.conservative, 0);
  const totalComprehensive = categories.reduce((sum, cat) => sum + cat.comprehensive, 0);

  const displayTotal = showComprehensive ? totalComprehensive : totalConservative;

  return (
    <div className="bg-gradient-to-b from-gray-50 to-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Infinity className="w-12 h-12 text-amber-600" />
            <h2 className="text-4xl font-bold text-gray-900">The Scope of Knowledge</h2>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-6">
            Explore the full breadth of what can be created. This isn't inflated marketing —
            this is a realistic breakdown of human knowledge mapped to educational resources.
          </p>

          <div className="bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-2xl p-8 max-w-4xl mx-auto mb-8">
            <div className="flex items-center justify-center gap-4 mb-4">
              <Sparkles className="w-8 h-8" />
              <h3 className="text-3xl font-bold">
                {displayTotal.toLocaleString()}
              </h3>
              <Sparkles className="w-8 h-8" />
            </div>
            <p className="text-lg mb-4">
              {showComprehensive ? 'Comprehensive' : 'Conservative'} Estimate of Unique Learning Topics
            </p>
            <button
              onClick={() => setShowComprehensive(!showComprehensive)}
              className="px-6 py-2 bg-white text-amber-600 rounded-full font-semibold hover:bg-amber-50 transition"
            >
              Show {showComprehensive ? 'Conservative' : 'Comprehensive'} Estimate
            </button>

            <div className="mt-6 pt-6 border-t border-amber-400">
              <p className="text-amber-100 text-sm mb-3">When multiplied by:</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div className="bg-white/10 rounded-lg p-3">
                  <div className="font-bold text-lg">40 Languages</div>
                  <div className="text-amber-100">= {(displayTotal * 40).toLocaleString()} resources</div>
                </div>
                <div className="bg-white/10 rounded-lg p-3">
                  <div className="font-bold text-lg">× 5 Grade Levels</div>
                  <div className="text-amber-100">= {(displayTotal * 40 * 5).toLocaleString()} resources</div>
                </div>
                <div className="bg-white/10 rounded-lg p-3">
                  <div className="font-bold text-lg">× 3 Formats</div>
                  <div className="text-amber-100">= {(displayTotal * 40 * 5 * 3).toLocaleString()} resources</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 max-w-4xl mx-auto">
            <div className="flex items-start gap-3">
              <Infinity className="w-6 h-6 text-amber-600 flex-shrink-0 mt-1" />
              <div className="text-left">
                <h4 className="font-bold text-gray-900 mb-2">This Is Just the Beginning</h4>
                <p className="text-gray-700 text-sm leading-relaxed">
                  These numbers represent our current understanding of human knowledge. As science advances,
                  new fields emerge, and cultures evolve, the scope will continue to grow. This estimate
                  excludes emerging technologies, future discoveries, and countless micro-specializations.
                  The true potential is genuinely limitless.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {categories.map((category) => {
            const Icon = category.icon;
            const isExpanded = expandedCategories.has(category.id);
            const displayCount = showComprehensive ? category.comprehensive : category.conservative;

            return (
              <div
                key={category.id}
                className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden transition-all hover:shadow-lg"
              >
                <button
                  onClick={() => toggleCategory(category.id)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-gray-50 transition"
                >
                  <div className="flex items-center gap-4 flex-1">
                    <div className="flex-shrink-0 w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
                      <Icon className="w-6 h-6 text-amber-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-1">{category.name}</h3>
                      <p className="text-gray-600 text-sm">{category.description}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-amber-600">
                        {displayCount.toLocaleString()}
                      </div>
                      <div className="text-xs text-gray-500">unique topics</div>
                    </div>
                  </div>
                  <div className="ml-4">
                    {isExpanded ? (
                      <ChevronUp className="w-6 h-6 text-gray-400" />
                    ) : (
                      <ChevronDown className="w-6 h-6 text-gray-400" />
                    )}
                  </div>
                </button>

                {isExpanded && (
                  <div className="px-6 pb-6 pt-2 bg-gray-50 border-t border-gray-200">
                    <div className="grid md:grid-cols-2 gap-4">
                      {category.subcategories.map((sub, index) => (
                        <div
                          key={index}
                          className="bg-white rounded-lg p-4 border border-gray-200"
                        >
                          <div className="flex items-start justify-between mb-2">
                            <h4 className="font-semibold text-gray-900">{sub.name}</h4>
                            <span className="text-amber-600 font-bold text-sm whitespace-nowrap ml-2">
                              {sub.count}
                            </span>
                          </div>
                          <p className="text-gray-600 text-sm">{sub.examples}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-12 bg-gradient-to-br from-gray-900 to-gray-800 text-white rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold mb-4">The Reality of Scale</h3>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            Even with conservative estimates, over 2 million unique learning topics exist to be documented.
            When adapted across languages, grade levels, and formats, this becomes hundreds of millions
            of educational resources — all free, all accessible, all forever.
          </p>
        </div>
      </div>
    </div>
  );
}
