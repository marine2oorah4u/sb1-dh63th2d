import { Target, Globe, Users, Heart, Award, Mountain } from 'lucide-react';

export default function PersonalGoalsSection() {
  const goals = [
    {
      category: 'Wood Badge Goals',
      icon: Award,
      color: 'from-amber-500 to-orange-500',
      items: [
        'Scout Law Course: Creating comprehensive training program for US Scouting',
        'International Programs: Developing worldwide versions of WYLC, Sea Badge, Powdered Horn',
        'Disability & Special Needs App: Building inclusive tools and organizing annual events',
        'USMC Veterans Community: Establishing meetups and support network',
        'Scouting Excellence: OA involvement, merit badge submissions, national service'
      ]
    },
    {
      category: 'International Scouting Outreach',
      icon: Globe,
      color: 'from-blue-500 to-cyan-500',
      items: [
        'Supporting every WOSM country and scouting federation worldwide',
        'Offering programs, badges, activities, and training courses',
        'Creating handbooks and guidebooks for leaders and youth',
        'Website development: landing pages and database systems',
        'Organizing local and international jamborees and events'
      ]
    },
    {
      category: 'Future Scouting Aspirations',
      icon: Mountain,
      color: 'from-green-500 to-emerald-500',
      items: [
        'Philmont Trek experience (2026-2027)',
        'Sea Badge and Powdered Horn courses',
        'National Jamboree 2026 service',
        'Camp staff and national accreditation team member',
        'Commissioner role and ultimately camp leadership'
      ]
    }
  ];

  return (
    <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Target className="w-12 h-12 text-amber-400" />
            <h2 className="text-5xl font-bold text-white">Personal Mission & Goals</h2>
          </div>
          <p className="text-2xl text-gray-300 max-w-4xl mx-auto mb-8">
            Using technology and dedication to spread peace, unity, and leave a lasting difference in the world
          </p>
          <div className="flex items-center justify-center gap-8 text-gray-400">
            <div className="flex items-center gap-2">
              <Heart className="w-6 h-6 text-red-400" />
              <span>Service</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-6 h-6 text-blue-400" />
              <span>Community</span>
            </div>
            <div className="flex items-center gap-2">
              <Globe className="w-6 h-6 text-green-400" />
              <span>Global Impact</span>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {goals.map((goalCategory) => (
            <div
              key={goalCategory.category}
              className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10 hover:border-white/20 transition-all hover:shadow-2xl"
            >
              <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${goalCategory.color} flex items-center justify-center mb-6`}>
                <goalCategory.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-6">{goalCategory.category}</h3>
              <ul className="space-y-4">
                {goalCategory.items.map((item, index) => (
                  <li key={index} className="flex items-start gap-3 text-gray-300">
                    <div className="w-2 h-2 rounded-full bg-amber-400 mt-2 flex-shrink-0" />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-amber-500/20 to-orange-500/20 border border-amber-500/30 rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-white mb-4">The Ripple Effect of Small Contributions</h3>
          <p className="text-gray-200 text-lg leading-relaxed">
            Just as a little help with AI access would enable the creation of an initial library of 300M+ resources—
            growing toward limitless knowledge—that could serve humanity for centuries, every small contribution to
            scouting programs creates ripples that touch lives across generations. Whether it's developing a new training program, supporting international
            scouting organizations, or creating inclusive tools for special needs youth, each effort multiplies into
            lasting positive change. This is about building a legacy that extends far beyond any individual lifetime.
          </p>
        </div>
      </div>
    </div>
  );
}
