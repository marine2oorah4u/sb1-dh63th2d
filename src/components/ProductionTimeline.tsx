import { useState, useEffect } from 'react';
import { TrendingUp, BookOpen, Globe, CheckCircle, Play, Pause } from 'lucide-react';

interface TimelineData {
  month: number;
  resourcesCreated: number;
  languagesCompleted: number;
  topicsCovered: number;
  totalOutput: number;
}

interface Preset {
  label: string;
  processes: number;
  months: number;
  data: TimelineData[];
}

const presets: Preset[] = [
  {
    label: '10,000 Processes',
    processes: 10000,
    months: 30,
    data: [
      { month: 1, resourcesCreated: 1000000, languagesCompleted: 1, topicsCovered: 10, totalOutput: 1000000 },
      { month: 2, resourcesCreated: 2000000, languagesCompleted: 2, topicsCovered: 20, totalOutput: 3000000 },
      { month: 3, resourcesCreated: 3000000, languagesCompleted: 3, topicsCovered: 30, totalOutput: 6000000 },
      { month: 6, resourcesCreated: 6000000, languagesCompleted: 6, topicsCovered: 60, totalOutput: 21000000 },
      { month: 9, resourcesCreated: 9000000, languagesCompleted: 10, topicsCovered: 100, totalOutput: 48000000 },
      { month: 12, resourcesCreated: 12000000, languagesCompleted: 14, topicsCovered: 150, totalOutput: 84000000 },
      { month: 15, resourcesCreated: 13000000, languagesCompleted: 18, topicsCovered: 250, totalOutput: 123000000 },
      { month: 18, resourcesCreated: 13000000, languagesCompleted: 23, topicsCovered: 400, totalOutput: 162000000 },
      { month: 21, resourcesCreated: 12000000, languagesCompleted: 28, topicsCovered: 600, totalOutput: 198000000 },
      { month: 24, resourcesCreated: 11000000, languagesCompleted: 32, topicsCovered: 750, totalOutput: 231000000 },
      { month: 27, resourcesCreated: 10000000, languagesCompleted: 36, topicsCovered: 900, totalOutput: 261000000 },
      { month: 30, resourcesCreated: 13000000, languagesCompleted: 40, topicsCovered: 1000, totalOutput: 300000000 },
    ]
  },
  {
    label: '25,000 Processes',
    processes: 25000,
    months: 12,
    data: [
      { month: 1, resourcesCreated: 7500000, languagesCompleted: 3, topicsCovered: 25, totalOutput: 7500000 },
      { month: 2, resourcesCreated: 15000000, languagesCompleted: 6, topicsCovered: 70, totalOutput: 22500000 },
      { month: 3, resourcesCreated: 22500000, languagesCompleted: 10, topicsCovered: 120, totalOutput: 45000000 },
      { month: 4, resourcesCreated: 28000000, languagesCompleted: 14, topicsCovered: 200, totalOutput: 73000000 },
      { month: 5, resourcesCreated: 32000000, languagesCompleted: 18, topicsCovered: 300, totalOutput: 105000000 },
      { month: 6, resourcesCreated: 35000000, languagesCompleted: 22, topicsCovered: 420, totalOutput: 140000000 },
      { month: 7, resourcesCreated: 35000000, languagesCompleted: 26, topicsCovered: 550, totalOutput: 175000000 },
      { month: 8, resourcesCreated: 32000000, languagesCompleted: 30, topicsCovered: 680, totalOutput: 207000000 },
      { month: 9, resourcesCreated: 30000000, languagesCompleted: 34, topicsCovered: 800, totalOutput: 237000000 },
      { month: 10, resourcesCreated: 27000000, languagesCompleted: 36, topicsCovered: 900, totalOutput: 264000000 },
      { month: 11, resourcesCreated: 22000000, languagesCompleted: 38, topicsCovered: 960, totalOutput: 286000000 },
      { month: 12, resourcesCreated: 14000000, languagesCompleted: 40, topicsCovered: 1000, totalOutput: 300000000 },
    ]
  },
  {
    label: '50,000 Processes',
    processes: 50000,
    months: 6,
    data: [
      { month: 1, resourcesCreated: 15000000, languagesCompleted: 5, topicsCovered: 50, totalOutput: 15000000 },
      { month: 2, resourcesCreated: 40000000, languagesCompleted: 12, topicsCovered: 150, totalOutput: 55000000 },
      { month: 3, resourcesCreated: 60000000, languagesCompleted: 20, topicsCovered: 350, totalOutput: 115000000 },
      { month: 4, resourcesCreated: 70000000, languagesCompleted: 28, topicsCovered: 600, totalOutput: 185000000 },
      { month: 5, resourcesCreated: 70000000, languagesCompleted: 35, topicsCovered: 850, totalOutput: 255000000 },
      { month: 6, resourcesCreated: 45000000, languagesCompleted: 40, topicsCovered: 1000, totalOutput: 300000000 },
    ]
  },
  {
    label: '100,000 Processes',
    processes: 100000,
    months: 3,
    data: [
      { month: 1, resourcesCreated: 30000000, languagesCompleted: 10, topicsCovered: 100, totalOutput: 30000000 },
      { month: 2, resourcesCreated: 135000000, languagesCompleted: 25, topicsCovered: 550, totalOutput: 165000000 },
      { month: 3, resourcesCreated: 135000000, languagesCompleted: 40, topicsCovered: 1000, totalOutput: 300000000 },
    ]
  },
];

export default function ProductionTimeline() {
  const [selectedPreset, setSelectedPreset] = useState(1);
  const [currentMonth, setCurrentMonth] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);

  const preset = presets[selectedPreset];

  const getCurrentDataIndex = () => {
    for (let i = 0; i < preset.data.length; i++) {
      if (preset.data[i].month >= currentMonth) {
        return i;
      }
    }
    return preset.data.length - 1;
  };

  const currentDataIndex = getCurrentDataIndex();
  const currentData = preset.data[currentDataIndex];
  const maxResources = Math.max(...preset.data.map(d => d.resourcesCreated));

  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setCurrentMonth((prev) => {
        if (prev >= preset.months) {
          setIsPlaying(false);
          return preset.months;
        }
        return prev + 1;
      });
    }, 1500);

    return () => clearInterval(interval);
  }, [isPlaying, preset.months]);

  const handlePlay = () => {
    if (currentMonth >= preset.months) {
      setCurrentMonth(1);
    }
    setIsPlaying(true);
  };

  const handlePresetChange = (index: number) => {
    setSelectedPreset(index);
    setCurrentMonth(1);
    setIsPlaying(false);
  };

  const formatNumber = (num: number) => {
    if (num >= 1_000_000) {
      return `${(num / 1_000_000).toFixed(1)}M`;
    }
    return num.toLocaleString();
  };

  return (
    <div className="bg-gradient-to-br from-gray-50 to-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-6">
            <TrendingUp className="w-10 h-10 text-amber-600" />
            <h2 className="text-4xl font-bold text-gray-900">Production Timeline</h2>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Select a process count to see how it affects the production timeline
          </p>

          <div className="max-w-4xl mx-auto mb-8">
            <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-amber-200 mb-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Choose Process Scale</h3>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
                {presets.map((p, index) => (
                  <button
                    key={index}
                    onClick={() => handlePresetChange(index)}
                    className={`px-4 py-3 rounded-lg font-medium transition ${
                      selectedPreset === index
                        ? 'bg-amber-600 text-white shadow-lg'
                        : 'bg-gray-200 hover:bg-gray-300 text-gray-700'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg p-4">
                  <div className="text-xs text-blue-800 font-medium mb-1">Timeline Duration</div>
                  <div className="text-2xl font-bold text-blue-900">{preset.months} months</div>
                </div>

                <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-lg p-4">
                  <div className="text-xs text-green-800 font-medium mb-1">Parallel Processes</div>
                  <div className="text-2xl font-bold text-green-900">{preset.processes.toLocaleString()}</div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between mb-4">
              <span className="text-gray-600 font-semibold">Month {currentMonth}</span>
              <button
                onClick={() => isPlaying ? setIsPlaying(false) : handlePlay()}
                className="flex items-center gap-2 px-6 py-2 bg-amber-600 text-white rounded-full hover:bg-amber-700 transition shadow-lg"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-4 h-4" />
                    Pause
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" />
                    Play Timeline
                  </>
                )}
              </button>
              <span className="text-2xl font-bold text-amber-600">
                {formatNumber(currentData.totalOutput)} Total
              </span>
            </div>
            <input
              type="range"
              min="1"
              max={preset.months}
              value={currentMonth}
              onChange={(e) => {
                setCurrentMonth(parseInt(e.target.value));
                setIsPlaying(false);
              }}
              className="w-full h-4 bg-gray-300 rounded-lg appearance-none cursor-pointer"
              style={{
                background: `linear-gradient(to right, #d97706 0%, #d97706 ${((currentMonth - 1) / (preset.months - 1)) * 100}%, #d1d5db ${((currentMonth - 1) / (preset.months - 1)) * 100}%, #d1d5db 100%)`
              }}
            />
            <div className="flex justify-between mt-2 text-sm text-gray-500">
              <span>Month 1</span>
              <span>Month {Math.ceil(preset.months / 2)}</span>
              <span>Month {preset.months}</span>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-4 gap-6 mb-12">
          <div className="bg-white rounded-2xl p-8 shadow-lg border-2 border-blue-200">
            <BookOpen className="w-12 h-12 text-blue-600 mb-4 mx-auto" />
            <div className="text-4xl font-bold text-gray-900 mb-2 text-center">
              {formatNumber(currentData.totalOutput)}
            </div>
            <div className="text-sm text-gray-600 text-center">Total Resources Created</div>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg border-2 border-green-200">
            <Globe className="w-12 h-12 text-green-600 mb-4 mx-auto" />
            <div className="text-4xl font-bold text-gray-900 mb-2 text-center">
              {currentData.languagesCompleted}
            </div>
            <div className="text-sm text-gray-600 text-center">Languages Completed</div>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg border-2 border-purple-200">
            <CheckCircle className="w-12 h-12 text-purple-600 mb-4 mx-auto" />
            <div className="text-4xl font-bold text-gray-900 mb-2 text-center">
              {currentData.topicsCovered}
            </div>
            <div className="text-sm text-gray-600 text-center">Topics Covered</div>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg border-2 border-amber-200">
            <TrendingUp className="w-12 h-12 text-amber-600 mb-4 mx-auto" />
            <div className="text-4xl font-bold text-gray-900 mb-2 text-center">
              {formatNumber(currentData.resourcesCreated)}
            </div>
            <div className="text-sm text-gray-600 text-center">This Period</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-xl border border-gray-200">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Production Progress by Period
          </h3>

          <div className="space-y-4">
            {preset.data.filter((_, idx) => idx <= currentDataIndex).map((data) => (
              <div key={data.month}>
                <div className="flex items-center gap-4 mb-2">
                  <div className="w-20 text-sm font-semibold text-gray-600">
                    Month {data.month}
                  </div>
                  <div className="flex-1">
                    <div className="h-8 bg-gray-100 rounded-full overflow-hidden relative">
                      <div
                        className="h-full bg-gradient-to-r from-amber-400 to-orange-500 rounded-full transition-all duration-300 flex items-center justify-end pr-3"
                        style={{ width: `${(data.resourcesCreated / maxResources) * 100}%` }}
                      >
                        <span className="text-white text-xs font-bold">
                          {formatNumber(data.resourcesCreated)}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="w-32 text-right text-xs text-gray-500">
                    {formatNumber(data.totalOutput)} total
                  </div>
                </div>
              </div>
            ))}
          </div>

          {currentMonth >= preset.months && (
            <div className="mt-8 p-6 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border-2 border-green-200">
              <div className="flex items-center gap-3 justify-center mb-2">
                <CheckCircle className="w-6 h-6 text-green-600" />
                <span className="text-xl font-bold text-gray-900">Production Complete!</span>
              </div>
              <p className="text-center text-gray-700 text-sm">
                Initial library of 300M+ resources across 40 languages complete
              </p>
            </div>
          )}
        </div>

        <div className="mt-8 bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-8 text-white">
          <h3 className="text-2xl font-bold mb-4">Understanding the Timeline</h3>
          <div className="grid md:grid-cols-3 gap-6 text-sm">
            <div>
              <div className="font-semibold text-amber-400 mb-2">Foundation Phase</div>
              <p className="text-gray-300">
                Initial ramp-up period with system optimization and template refinement. Output increases as processes stabilize.
              </p>
            </div>
            <div>
              <div className="font-semibold text-green-400 mb-2">Peak Production Phase</div>
              <p className="text-gray-300">
                Full-scale parallel processing at maximum efficiency. All systems running optimally with highest throughput.
              </p>
            </div>
            <div>
              <div className="font-semibold text-blue-400 mb-2">Completion Phase</div>
              <p className="text-gray-300">
                Final content generation, refinement, and quality assurance. Production naturally tapers as library nears completion.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
