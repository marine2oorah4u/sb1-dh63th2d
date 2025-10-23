import { useEffect, useState } from 'react';
import {
  FileText, Edit3, Image, Languages, CheckCircle2,
  Upload, Database, Play, Pause, Zap
} from 'lucide-react';

interface ProcessItem {
  id: string;
  progress: number;
  currentStage: number;
  speed: number;
}

type VisualizationMode = 'color-changing' | 'stage-sections';

interface ProcessStage {
  name: string;
  icon: typeof FileText;
  color: string;
  x: number;
}

export default function EnhancedProcessFlow() {
  const [isRunning, setIsRunning] = useState(false);
  const [items, setItems] = useState<ProcessItem[]>([]);
  const [selectedMultiplier, setSelectedMultiplier] = useState(0);
  const [completedCount, setCompletedCount] = useState(0);
  const [mode, setMode] = useState<VisualizationMode>('color-changing');

  const stages: ProcessStage[] = [
    { name: 'Content', icon: FileText, color: '#3b82f6', x: 50 },
    { name: 'Format', icon: Edit3, color: '#a855f7', x: 200 },
    { name: 'Assets', icon: Image, color: '#10b981', x: 350 },
    { name: 'Translate', icon: Languages, color: '#f59e0b', x: 500 },
    { name: 'Quality', icon: CheckCircle2, color: '#ef4444', x: 650 },
    { name: 'Publish', icon: Upload, color: '#14b8a6', x: 800 },
    { name: 'Archive', icon: Database, color: '#8b5cf6', x: 950 }
  ];

  const multiplierLevels = [
    { value: 1, label: '1 Process', throughput: '1/min', displayBars: 1, speed: 0.5 },
    { value: 10, label: '10 Processes', throughput: '10/min', displayBars: 10, speed: 0.6 },
    { value: 100, label: '100 Processes', throughput: '100/min', displayBars: 50, speed: 0.8 },
    { value: 1000, label: '1K Processes', throughput: '1K/min', displayBars: 80, speed: 1.0 },
    { value: 10000, label: '10K Processes', throughput: '10K/min', displayBars: 100, speed: 1.5 },
    { value: 50000, label: '50K Processes', throughput: '50K/min', displayBars: 150, speed: 2.0 },
    { value: 100000, label: '100K+ Processes', throughput: '100K+/min', displayBars: 200, speed: 3.0 }
  ];

  const currentLevel = multiplierLevels[selectedMultiplier];

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setItems((prev) => {
        const updated = prev
          .map((item) => {
            const newProgress = item.progress + item.speed;
            const newStage = Math.floor((newProgress / 100) * stages.length);

            if (newProgress >= 100) {
              setCompletedCount((c) => c + 1);
              return null;
            }

            return { ...item, progress: Math.min(newProgress, 100), currentStage: Math.min(newStage, stages.length - 1) };
          })
          .filter((item): item is ProcessItem => item !== null);

        if (updated.length < currentLevel.displayBars) {
          const itemsToSpawn = Math.max(1, Math.ceil(currentLevel.displayBars / 20));
          for (let i = 0; i < itemsToSpawn; i++) {
            if (updated.length >= currentLevel.displayBars) break;
            updated.push({
              id: Date.now().toString() + Math.random() + i,
              progress: 0,
              currentStage: 0,
              speed: currentLevel.speed + Math.random() * 0.2
            });
          }
        }

        return updated;
      });
    }, 50);

    return () => clearInterval(interval);
  }, [isRunning, currentLevel, stages.length]);

  const toggleDemo = () => {
    if (!isRunning) {
      setItems([{
        id: Date.now().toString(),
        progress: 0,
        currentStage: 0,
        speed: currentLevel.speed
      }]);
      setCompletedCount(0);
    }
    setIsRunning(!isRunning);
  };

  const barHeight = currentLevel.displayBars <= 10 ? 16 : currentLevel.displayBars <= 50 ? 8 : currentLevel.displayBars <= 100 ? 6 : 4;
  const barGap = currentLevel.displayBars <= 10 ? 8 : currentLevel.displayBars <= 50 ? 4 : currentLevel.displayBars <= 100 ? 3 : 2;

  return (
    <div className="bg-gradient-to-br from-gray-900 to-gray-800 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Zap className="w-10 h-10 text-amber-400" />
            <h2 className="text-4xl font-bold text-white">Continuous Process Flow Visualization</h2>
          </div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            Watch how content flows smoothly through the production pipeline with scalable parallel processing
          </p>

          <div className="flex items-center justify-center gap-4 mb-8">
            <button
              onClick={toggleDemo}
              className="flex items-center gap-2 px-8 py-4 bg-amber-500 text-white font-semibold rounded-full hover:bg-amber-600 transition shadow-lg"
            >
              {isRunning ? (
                <>
                  <Pause className="w-5 h-5" />
                  Pause
                </>
              ) : (
                <>
                  <Play className="w-5 h-5" />
                  Start Flow
                </>
              )}
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          <div className="bg-white/10 backdrop-blur rounded-2xl p-6 text-center">
            <div className="text-5xl font-bold text-amber-400 mb-2">{items.length}</div>
            <div className="text-gray-300 text-sm">Items In Pipeline</div>
          </div>
          <div className="bg-white/10 backdrop-blur rounded-2xl p-6 text-center">
            <div className="text-5xl font-bold text-green-400 mb-2">{completedCount}</div>
            <div className="text-gray-300 text-sm">Completed</div>
          </div>
          <div className="bg-white/10 backdrop-blur rounded-2xl p-6 text-center">
            <div className="text-5xl font-bold text-blue-400 mb-2">
              {currentLevel.throughput}
            </div>
            <div className="text-gray-300 text-sm">Throughput Rate</div>
          </div>
        </div>

        <div className="mb-6 flex justify-center gap-4">
          <button
            onClick={() => setMode('color-changing')}
            className={`px-6 py-3 rounded-lg font-medium transition ${
              mode === 'color-changing'
                ? 'bg-blue-500 text-white'
                : 'bg-white/10 text-gray-300 hover:bg-white/20'
            }`}
          >
            Color-Changing Bars
          </button>
          <button
            onClick={() => setMode('stage-sections')}
            className={`px-6 py-3 rounded-lg font-medium transition ${
              mode === 'stage-sections'
                ? 'bg-blue-500 text-white'
                : 'bg-white/10 text-gray-300 hover:bg-white/20'
            }`}
          >
            Stage-Section Bars
          </button>
        </div>

        <div className="bg-white/10 backdrop-blur rounded-2xl p-8 mb-8">
          <div className="flex items-center gap-3 mb-6">
            <Zap className="w-6 h-6 text-amber-400" />
            <h3 className="text-2xl font-bold text-white">Process Scale: {currentLevel.label}</h3>
          </div>

          <div className="mb-6">
            <input
              type="range"
              min="0"
              max={multiplierLevels.length - 1}
              value={selectedMultiplier}
              onChange={(e) => {
                setSelectedMultiplier(parseInt(e.target.value));
                setItems([]);
                setCompletedCount(0);
                setIsRunning(false);
              }}
              className="w-full h-3 bg-white/20 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between mt-2 text-xs text-gray-400">
              {multiplierLevels.map((level, idx) => (
                <span key={idx} className={idx === selectedMultiplier ? 'text-amber-400 font-bold' : ''}>
                  {level.value >= 1000 ? `${level.value / 1000}K` : level.value}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-gray-900/50 rounded-xl p-6 relative overflow-hidden" style={{ minHeight: '400px', maxHeight: '600px' }}>
            <div className="flex items-center justify-between mb-4">
              {stages.map((stage, idx) => (
                <div key={idx} className="flex flex-col items-center text-center" style={{ width: '14%' }}>
                  <div className="bg-white/10 p-3 rounded-full mb-2">
                    <stage.icon className="w-5 h-5" style={{ color: stage.color }} />
                  </div>
                  <span className="text-xs text-gray-300 font-medium">{stage.name}</span>
                </div>
              ))}
            </div>

            <div className="relative" style={{ minHeight: '300px' }}>
              <div className="space-y-1" style={{ gap: `${barGap}px` }}>
                {items.map((item) => {
                  const stageProgress = (item.progress / 100) * stages.length;
                  const currentStageIndex = Math.floor(stageProgress);
                  const stageColor = stages[Math.min(currentStageIndex, stages.length - 1)].color;

                  return (
                    <div key={item.id} className="relative">
                      {mode === 'color-changing' ? (
                        <div
                          className="rounded-full transition-all duration-300 shadow-lg"
                          style={{
                            width: `${item.progress}%`,
                            height: `${barHeight}px`,
                            backgroundColor: stageColor,
                            boxShadow: `0 0 10px ${stageColor}40`
                          }}
                        />
                      ) : (
                        <div className="flex h-4 rounded-full overflow-hidden bg-gray-800" style={{ height: `${barHeight}px` }}>
                          {stages.map((stage, idx) => {
                            const stageStart = (idx / stages.length) * 100;
                            const stageEnd = ((idx + 1) / stages.length) * 100;
                            const isActive = item.progress >= stageStart;
                            const stageFill = Math.min(100, Math.max(0, ((item.progress - stageStart) / (stageEnd - stageStart)) * 100));

                            return (
                              <div
                                key={idx}
                                className="relative transition-all duration-300"
                                style={{
                                  width: `${100 / stages.length}%`,
                                  backgroundColor: isActive ? stage.color : '#1f2937',
                                  opacity: isActive ? (stageFill / 100) * 0.7 + 0.3 : 0.3
                                }}
                              />
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {items.length === 0 && !isRunning && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-gray-400">
                  <Play className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p className="text-sm">Click "Start Flow" to begin visualization</p>
                </div>
              </div>
            )}
          </div>

          <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div className="bg-gray-900/50 rounded-lg p-3">
              <div className="text-gray-400 mb-1">Process Count</div>
              <div className="text-white font-bold text-lg">{currentLevel.value.toLocaleString()}</div>
            </div>
            <div className="bg-gray-900/50 rounded-lg p-3">
              <div className="text-gray-400 mb-1">Display Bars</div>
              <div className="text-white font-bold text-lg">{currentLevel.displayBars}</div>
            </div>
            <div className="bg-gray-900/50 rounded-lg p-3">
              <div className="text-gray-400 mb-1">Flow Speed</div>
              <div className="text-white font-bold text-lg">{currentLevel.speed.toFixed(1)}x</div>
            </div>
            <div className="bg-gray-900/50 rounded-lg p-3">
              <div className="text-gray-400 mb-1">Bar Height</div>
              <div className="text-white font-bold text-lg">{barHeight}px</div>
            </div>
          </div>
        </div>

        <div className="bg-white/5 backdrop-blur rounded-2xl p-6">
          <h3 className="text-xl font-bold text-white mb-4">Process Pipeline Stages</h3>
          <div className="grid md:grid-cols-7 gap-4">
            {stages.map((stage, idx) => (
              <div key={idx} className="text-center">
                <div className="bg-gray-900/50 p-4 rounded-xl mb-2">
                  <stage.icon className="w-8 h-8 mx-auto" style={{ color: stage.color }} />
                </div>
                <div className="text-white font-medium text-sm">{stage.name}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
