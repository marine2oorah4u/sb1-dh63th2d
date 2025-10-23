import { useEffect, useState } from 'react';
import {
  FileText, Edit3, Image, Languages, CheckCircle2,
  Upload, Database, ArrowRight, Zap, Play, Pause, TrendingUp
} from 'lucide-react';

interface ProcessStep {
  id: string;
  name: string;
  icon: typeof FileText;
  status: 'pending' | 'processing' | 'complete';
  progress: number;
  color: string;
}

interface ContentItem {
  id: string;
  topic: string;
  status: 'queued' | 'processing' | 'complete';
  currentStep: number;
}

export default function ProcessExecutionDemo() {
  const [isRunning, setIsRunning] = useState(false);
  const [contentItems, setContentItems] = useState<ContentItem[]>([]);
  const [processedCount, setProcessedCount] = useState(0);
  const [activeProcesses, setActiveProcesses] = useState(0);
  const [processMultiplier, setProcessMultiplier] = useState(1);

  const processSteps: ProcessStep[] = [
    { id: '1', name: 'Content Creation', icon: FileText, status: 'pending', progress: 0, color: 'bg-blue-500' },
    { id: '2', name: 'Formatting', icon: Edit3, status: 'pending', progress: 0, color: 'bg-purple-500' },
    { id: '3', name: 'Asset Integration', icon: Image, status: 'pending', progress: 0, color: 'bg-green-500' },
    { id: '4', name: 'Translation', icon: Languages, status: 'pending', progress: 0, color: 'bg-amber-500' },
    { id: '5', name: 'Quality Check', icon: CheckCircle2, status: 'pending', progress: 0, color: 'bg-red-500' },
    { id: '6', name: 'Publishing', icon: Upload, status: 'pending', progress: 0, color: 'bg-teal-500' },
    { id: '7', name: 'Archiving', icon: Database, status: 'pending', progress: 0, color: 'bg-indigo-500' },
  ];

  const sampleTopics = [
    'Photosynthesis', 'World War II', 'Algebra Basics', 'Climate Change',
    'Shakespeare', 'Cell Biology', 'Ancient Rome', 'Calculus',
    'Chemical Reactions', 'Modern Physics', 'Renaissance Art', 'Genetics'
  ];

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setContentItems((prev) => {
        const updated = prev.map((item) => {
          if (item.status === 'processing' && item.currentStep < processSteps.length - 1) {
            if (Math.random() > 0.3) {
              return { ...item, currentStep: item.currentStep + 1 };
            }
          } else if (item.status === 'processing' && item.currentStep === processSteps.length - 1) {
            setProcessedCount((c) => c + 1);
            return { ...item, status: 'complete' };
          }
          return item;
        });

        const processing = updated.filter((i) => i.status === 'processing').length;
        const queued = updated.filter((i) => i.status === 'queued');
        const maxProcesses = Math.min(8 * processMultiplier, 100);

        if (processing < maxProcesses && queued.length > 0) {
          const nextItem = queued[0];
          updated[updated.findIndex((i) => i.id === nextItem.id)] = {
            ...nextItem,
            status: 'processing',
          };
        }

        const maxItems = Math.min(15 * processMultiplier, 200);
        const spawnChance = Math.max(0.3, 0.7 - (processMultiplier * 0.05));
        if (updated.length < maxItems && Math.random() > spawnChance) {
          updated.push({
            id: Date.now().toString(),
            topic: sampleTopics[Math.floor(Math.random() * sampleTopics.length)],
            status: 'queued',
            currentStep: 0,
          });
        }

        setActiveProcesses(updated.filter((i) => i.status === 'processing').length);
        return updated;
      });
    }, 500);

    return () => clearInterval(interval);
  }, [isRunning, processMultiplier]);

  const toggleDemo = () => {
    if (!isRunning) {
      setContentItems([
        { id: '1', topic: 'Photosynthesis', status: 'processing', currentStep: 0 },
        { id: '2', topic: 'World War II', status: 'processing', currentStep: 0 },
        { id: '3', topic: 'Algebra Basics', status: 'queued', currentStep: 0 },
      ]);
      setProcessedCount(0);
    }
    setIsRunning(!isRunning);
  };

  return (
    <div className="bg-gradient-to-br from-gray-900 to-gray-800 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Zap className="w-10 h-10 text-amber-400" />
            <h2 className="text-4xl font-bold text-white">Live Process Execution Demo</h2>
          </div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-6">
            Watch how multiple content pieces flow through the production pipeline simultaneously
          </p>
          <button
            onClick={toggleDemo}
            className="flex items-center gap-2 px-8 py-4 bg-amber-500 text-white font-semibold rounded-full hover:bg-amber-600 transition shadow-lg mx-auto"
          >
            {isRunning ? (
              <>
                <Pause className="w-5 h-5" />
                Pause Demo
              </>
            ) : (
              <>
                <Play className="w-5 h-5" />
                Start Demo
              </>
            )}
          </button>
        </div>

        <div className="bg-white/10 backdrop-blur rounded-2xl p-8 mb-8">
          <div className="flex items-center gap-3 mb-6">
            <TrendingUp className="w-6 h-6 text-amber-400" />
            <h3 className="text-2xl font-bold text-white">Process Multiplier</h3>
          </div>

          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-300">Parallel Processing Scale:</span>
              <span className="text-2xl font-bold text-amber-400">{processMultiplier}x</span>
            </div>
            <input
              type="range"
              min="1"
              max="20"
              value={processMultiplier}
              onChange={(e) => setProcessMultiplier(parseInt(e.target.value))}
              className="w-full h-3 bg-gray-700 rounded-lg appearance-none cursor-pointer"
              style={{
                background: `linear-gradient(to right, #f59e0b 0%, #f59e0b ${((processMultiplier - 1) / 19) * 100}%, #374151 ${((processMultiplier - 1) / 19) * 100}%, #374151 100%)`
              }}
            />
            <div className="flex justify-between mt-2 text-xs text-gray-400">
              <span>1x</span>
              <span>5x</span>
              <span>10x</span>
              <span>15x</span>
              <span>20x</span>
            </div>
            <p className="text-xs text-gray-400 mt-3">
              Higher multipliers show more processes running in parallel (not faster individual processes)
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-8">
          <div className="bg-white/10 backdrop-blur rounded-2xl p-6 text-center">
            <div className="text-5xl font-bold text-amber-400 mb-2">{activeProcesses}</div>
            <div className="text-gray-300 text-sm">Active Processes</div>
          </div>
          <div className="bg-white/10 backdrop-blur rounded-2xl p-6 text-center">
            <div className="text-5xl font-bold text-green-400 mb-2">{processedCount}</div>
            <div className="text-gray-300 text-sm">Items Completed</div>
          </div>
          <div className="bg-white/10 backdrop-blur rounded-2xl p-6 text-center">
            <div className="text-5xl font-bold text-blue-400 mb-2">
              {contentItems.filter((i) => i.status === 'queued').length}
            </div>
            <div className="text-gray-300 text-sm">Items in Queue</div>
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur rounded-2xl p-8 mb-8">
          <h3 className="text-2xl font-bold text-white mb-6">Process Pipeline</h3>
          <div className="grid grid-cols-7 gap-2 mb-8">
            {processSteps.map((step, index) => (
              <div key={step.id} className="text-center">
                <div className="bg-white/20 rounded-lg p-4 mb-2 relative overflow-hidden">
                  <step.icon className="w-8 h-8 text-white mx-auto mb-2" />
                  <div className="text-xs text-gray-200 font-medium">{step.name}</div>
                  {contentItems.filter((i) => i.status === 'processing' && i.currentStep === index).length > 0 && (
                    <div className="absolute top-1 right-1 w-6 h-6 bg-amber-400 text-gray-900 rounded-full flex items-center justify-center text-xs font-bold">
                      {contentItems.filter((i) => i.status === 'processing' && i.currentStep === index).length}
                    </div>
                  )}
                </div>
                {index < processSteps.length - 1 && (
                  <ArrowRight className="w-4 h-4 text-gray-500 mx-auto" />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-white mb-6">Content Items in Production</h3>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {contentItems.length === 0 ? (
              <div className="text-center text-gray-400 py-12">
                Click "Start Demo" to see the process in action
              </div>
            ) : (
              contentItems.map((item) => (
                <div
                  key={item.id}
                  className={`bg-white/5 rounded-lg p-4 transition-all ${
                    item.status === 'complete' ? 'opacity-50' : ''
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-3 h-3 rounded-full ${
                          item.status === 'complete'
                            ? 'bg-green-400'
                            : item.status === 'processing'
                            ? 'bg-amber-400 animate-pulse'
                            : 'bg-gray-400'
                        }`}
                      />
                      <span className="text-white font-medium">{item.topic}</span>
                    </div>
                    <span className="text-gray-300 text-sm">
                      {item.status === 'complete'
                        ? 'Complete'
                        : `Step ${item.currentStep + 1} of ${processSteps.length}`}
                    </span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-amber-500 to-green-500 transition-all duration-500"
                      style={{
                        width: `${((item.currentStep + 1) / processSteps.length) * 100}%`,
                      }}
                    />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="mt-8 bg-amber-500/20 border border-amber-500/50 rounded-xl p-6">
          <h4 className="text-lg font-semibold text-amber-400 mb-3">How This Scales</h4>
          <p className="text-gray-200 text-sm leading-relaxed">
            This demo shows a small sample running at normal speed. In production, the system would run
            thousands of parallel processes simultaneously, with each process handling multiple content items
            at different stages. The efficient pipeline design ensures maximum throughput while maintaining
            quality at every stage. With proper AI API access and cloud infrastructure, I can create an initial
            library of 300M+ resources in 6-10 months, with unlimited expansion potential afterward.
          </p>
        </div>
      </div>
    </div>
  );
}
