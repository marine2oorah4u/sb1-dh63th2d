import { useState, useEffect } from 'react';
import {
  FileText, Palette, Image, Globe, CheckCircle, Upload,
  Database, FileCheck, AlertCircle, Clock, ArrowDown, Play
} from 'lucide-react';

interface WorkflowStep {
  id: number;
  title: string;
  icon: typeof FileText;
  description: string;
  subSteps: string[];
  duration: string;
  outputs: string[];
  color: string;
  bgColor: string;
  iconColor: string;
  progressText: string;
}

export default function DetailedWorkflow() {
  const [activeStep, setActiveStep] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [stepProgress, setStepProgress] = useState(0);
  const [currentAction, setCurrentAction] = useState('');

  const workflowSteps: WorkflowStep[] = [
    {
      id: 1,
      title: 'Content Generation',
      icon: FileText,
      description: 'AI system creates educational content based on curriculum standards and learning objectives',
      subSteps: [
        'Research and gather accurate information',
        'Structure content by grade level complexity',
        'Generate explanations with examples',
        'Create practice problems and activities',
        'Ensure accuracy and educational value'
      ],
      duration: '2-5 minutes per resource',
      outputs: ['Raw educational text', 'Structured outline', 'Learning objectives'],
      color: 'border-blue-500',
      bgColor: 'bg-blue-500',
      iconColor: 'text-blue-500',
      progressText: 'Generating educational content...'
    },
    {
      id: 2,
      title: 'Format & Style Application',
      icon: Palette,
      description: 'Apply consistent formatting, styling, and structure to ensure professional presentation',
      subSteps: [
        'Apply typography and layout standards',
        'Structure headings and sections',
        'Format tables, lists, and diagrams',
        'Apply color schemes and visual hierarchy',
        'Ensure readability across formats'
      ],
      duration: '1-2 minutes',
      outputs: ['Formatted document', 'Style metadata', 'Layout specifications'],
      color: 'border-purple-500',
      bgColor: 'bg-purple-500',
      iconColor: 'text-purple-500',
      progressText: 'Applying formatting and styles...'
    },
    {
      id: 3,
      title: 'Media & Asset Integration',
      icon: Image,
      description: 'Source, verify, and integrate relevant images, diagrams, and multimedia elements',
      subSteps: [
        'Identify visual learning opportunities',
        'Search and curate appropriate images',
        'Generate custom diagrams if needed',
        'Add captions and alt text',
        'Optimize for web and print formats'
      ],
      duration: '3-4 minutes',
      outputs: ['Integrated media files', 'Alt text descriptions', 'Image licenses'],
      color: 'border-green-500',
      bgColor: 'bg-green-500',
      iconColor: 'text-green-500',
      progressText: 'Integrating images and multimedia...'
    },
    {
      id: 4,
      title: 'Translation Processing',
      icon: Globe,
      description: 'Translate content into 20-40 major world languages with cultural adaptation',
      subSteps: [
        'Translate text while preserving meaning',
        'Adapt cultural references and examples',
        'Adjust units and measurements',
        'Maintain educational terminology accuracy',
        'Generate parallel versions for all languages'
      ],
      duration: '5-8 minutes (parallel processing)',
      outputs: ['40+ language versions', 'Cultural adaptation notes', 'Translation glossaries'],
      color: 'border-amber-500',
      bgColor: 'bg-amber-500',
      iconColor: 'text-amber-500',
      progressText: 'Translating into 40+ languages...'
    },
    {
      id: 5,
      title: 'Quality Assurance - Round 1',
      icon: CheckCircle,
      description: 'First comprehensive review for accuracy, completeness, and educational quality',
      subSteps: [
        'Verify factual accuracy',
        'Check for completeness and gaps',
        'Assess age-appropriateness',
        'Review learning progression',
        'Flag issues for revision'
      ],
      duration: '2-3 minutes',
      outputs: ['Quality report', 'Revision suggestions', 'Approval status'],
      color: 'border-red-500',
      bgColor: 'bg-red-500',
      iconColor: 'text-red-500',
      progressText: 'Running quality assurance checks...'
    },
    {
      id: 6,
      title: 'Quality Assurance - Round 2',
      icon: FileCheck,
      description: 'Second review focusing on consistency, accessibility, and cross-language verification',
      subSteps: [
        'Check translation consistency',
        'Verify accessibility compliance',
        'Test interactive elements',
        'Review across all formats',
        'Final approval checkpoint'
      ],
      duration: '2-3 minutes',
      outputs: ['Final approval', 'Accessibility report', 'Format verification'],
      color: 'border-pink-500',
      bgColor: 'bg-pink-500',
      iconColor: 'text-pink-500',
      progressText: 'Performing final quality review...'
    },
    {
      id: 7,
      title: 'Multi-Format Publishing',
      icon: Upload,
      description: 'Generate and publish in multiple file formats for different use cases',
      subSteps: [
        'Generate PDF versions (print & digital)',
        'Create EPUB for e-readers',
        'Build HTML for web access',
        'Generate interactive web version',
        'Create low-bandwidth versions',
        'Publish to distribution channels'
      ],
      duration: '2-3 minutes',
      outputs: ['PDF files', 'EPUB files', 'HTML versions', 'Interactive modules'],
      color: 'border-teal-500',
      bgColor: 'bg-teal-500',
      iconColor: 'text-teal-500',
      progressText: 'Publishing in multiple formats...'
    },
    {
      id: 8,
      title: 'Archiving & Preservation',
      icon: Database,
      description: 'Store in multiple redundant locations to ensure permanent preservation',
      subSteps: [
        'Upload to primary database',
        'Create redundant backups',
        'Store in archive repositories',
        'Generate catalog metadata',
        'Index for search and retrieval',
        'Verify data integrity'
      ],
      duration: '1-2 minutes',
      outputs: ['Database entries', 'Backup confirmations', 'Archive metadata', 'Search indexes'],
      color: 'border-indigo-500',
      bgColor: 'bg-indigo-500',
      iconColor: 'text-indigo-500',
      progressText: 'Archiving and preserving content...'
    },
  ];

  useEffect(() => {
    if (!isAnimating) {
      setProgress(0);
      setStepProgress(0);
      setCurrentAction('');
      return;
    }

    const totalDuration = 60000;
    const stepDuration = totalDuration / workflowSteps.length;
    const updateInterval = 150;
    let elapsed = 0;

    const interval = setInterval(() => {
      elapsed += updateInterval;
      const overallProgress = (elapsed / totalDuration) * 100;
      setProgress(overallProgress);

      const currentStepIndex = Math.min(
        Math.floor((elapsed / totalDuration) * workflowSteps.length),
        workflowSteps.length - 1
      );

      setActiveStep(currentStepIndex);

      const stepElapsed = elapsed - (currentStepIndex * stepDuration);
      const stepProg = Math.min((stepElapsed / stepDuration) * 100, 100);
      setStepProgress(stepProg);

      const currentStep = workflowSteps[currentStepIndex];
      const subStepIndex = Math.floor((stepProg / 100) * currentStep.subSteps.length);
      const subStepIndex2 = Math.min(subStepIndex, currentStep.subSteps.length - 1);
      setCurrentAction(currentStep.subSteps[subStepIndex2]);

      if (elapsed >= totalDuration) {
        clearInterval(interval);
        setTimeout(() => {
          setIsAnimating(false);
          setProgress(0);
          setStepProgress(0);
          setActiveStep(0);
          setCurrentAction('');
        }, 1000);
      }
    }, updateInterval);

    return () => clearInterval(interval);
  }, [isAnimating]);

  const startAnimation = () => {
    setActiveStep(0);
    setProgress(0);
    setStepProgress(0);
    setCurrentAction('');
    setIsAnimating(true);
  };

  const totalDuration = '18-30 minutes per complete content item (all languages)';

  return (
    <div className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Detailed Production Workflow
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-4">
            Every educational resource flows through this comprehensive 8-stage pipeline
          </p>
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 border border-blue-200 rounded-lg mb-6">
            <AlertCircle className="w-5 h-5 text-blue-600" />
            <p className="text-sm text-blue-800 font-medium">
              This is an example demonstration of how the workflow can operate
            </p>
          </div>
          <div className="flex items-center justify-center gap-4">
            <button
              onClick={startAnimation}
              disabled={isAnimating}
              className={`flex items-center gap-2 px-8 py-4 rounded-full font-semibold transition shadow-lg ${
                isAnimating
                  ? 'bg-gray-400 text-white cursor-not-allowed'
                  : 'bg-amber-600 text-white hover:bg-amber-700'
              }`}
            >
              {isAnimating ? (
                <>
                  <Play className="w-5 h-5" />
                  Processing...
                </>
              ) : (
                <>
                  <Play className="w-5 h-5" />
                  Watch Full Process
                </>
              )}
            </button>
          </div>
        </div>

        <div className="mb-12 bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl p-8 border-2 border-amber-200">
          <div className="flex items-center gap-3 mb-4">
            <Clock className="w-8 h-8 text-amber-600" />
            <h3 className="text-2xl font-bold text-gray-900">Total Processing Time</h3>
          </div>
          <p className="text-lg text-gray-700 mb-2">{totalDuration}</p>
          <p className="text-sm text-gray-600">
            With parallel processing across thousands of instances, I can produce millions of
            resources simultaneously while maintaining quality at every stage.
          </p>
        </div>

        {isAnimating && (
          <div className="mb-8">
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border-2 border-gray-700 shadow-2xl p-8">
              <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-semibold text-gray-300">Overall Progress</span>
                  <span className="text-sm font-bold text-amber-400">{Math.round(progress)}%</span>
                </div>
                <div className="h-4 bg-gray-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-amber-500 via-orange-500 to-green-500 transition-all duration-300 ease-linear"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  {workflowSteps.map((step, index) => (
                    <div
                      key={step.id}
                      className={`relative flex items-center gap-4 p-4 rounded-xl transition-all ${
                        index < activeStep
                          ? 'bg-green-900 bg-opacity-30 border-2 border-green-500'
                          : index === activeStep
                          ? `bg-opacity-20 border-2 ${step.color} ${step.bgColor} scale-105 shadow-lg`
                          : 'bg-gray-800 border-2 border-gray-700 opacity-50'
                      }`}
                    >
                      <div className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center ${
                        index < activeStep
                          ? 'bg-green-500'
                          : index === activeStep
                          ? step.bgColor
                          : 'bg-gray-700'
                      }`}>
                        <span className="text-white font-bold">{step.id}</span>
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-bold text-gray-400 mb-1">STEP {step.id}</div>
                        <div className={`text-base font-semibold ${
                          index < activeStep
                            ? 'text-green-400'
                            : index === activeStep
                            ? 'text-white'
                            : 'text-gray-500'
                        }`}>
                          {step.title}
                        </div>
                        {index === activeStep && (
                          <div className="mt-2">
                            <div className="h-1.5 bg-gray-700 rounded-full overflow-hidden">
                              <div
                                className={`h-full ${step.bgColor} transition-all duration-300 ease-linear`}
                                style={{ width: `${stepProgress}%` }}
                              />
                            </div>
                          </div>
                        )}
                      </div>

                      {index < activeStep && (
                        <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0" />
                      )}

                      {index < workflowSteps.length - 1 && (
                        <div className={`absolute left-6 top-full w-0.5 h-4 ${
                          index < activeStep ? 'bg-green-500' : 'bg-gray-700'
                        }`} />
                      )}
                    </div>
                  ))}
                </div>

                <div className="bg-gray-800 rounded-xl p-6 border-2 border-gray-700">
                  <div className="mb-6">
                    <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${workflowSteps[activeStep].bgColor} bg-opacity-20 border ${workflowSteps[activeStep].color} mb-4`}>
                      {(() => {
                        const Icon = workflowSteps[activeStep].icon;
                        return <Icon className={`w-6 h-6 ${workflowSteps[activeStep].iconColor}`} />;
                      })()}
                      <span className="text-white font-semibold">
                        Step {workflowSteps[activeStep].id}: {workflowSteps[activeStep].title}
                      </span>
                    </div>

                    <p className={`text-lg font-medium ${workflowSteps[activeStep].iconColor} mb-4`}>
                      {workflowSteps[activeStep].progressText}
                    </p>

                    <div className="bg-gray-900 rounded-lg p-4 mb-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-400">Current Action:</span>
                        <span className="text-sm font-bold text-white">{Math.round(stepProgress)}%</span>
                      </div>
                      <p className="text-sm text-gray-300 min-h-[2.5rem] flex items-center">
                        {currentAction}
                      </p>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-gray-400 mb-3 flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 text-amber-500" />
                      Process Steps
                    </h4>
                    <ul className="space-y-2">
                      {workflowSteps[activeStep].subSteps.map((subStep, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm text-gray-400">
                          <span className="text-amber-500 mt-0.5">•</span>
                          <span>{subStep}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {!isAnimating && (
          <>
            <div className="grid lg:grid-cols-4 gap-4 mb-8">
              {workflowSteps.map((step, index) => (
                <button
                  key={step.id}
                  onClick={() => setActiveStep(index)}
                  className={`p-4 rounded-lg border-2 transition text-left ${
                    activeStep === index
                      ? `${step.color} bg-white shadow-lg transform scale-105`
                      : 'border-gray-200 bg-gray-50 hover:bg-white'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <step.icon className={`w-5 h-5 ${activeStep === index ? 'text-gray-900' : 'text-gray-400'}`} />
                    <span className="text-xs font-bold text-gray-500">Step {step.id}</span>
                  </div>
                  <div className={`text-sm font-semibold ${activeStep === index ? 'text-gray-900' : 'text-gray-600'}`}>
                    {step.title}
                  </div>
                </button>
              ))}
            </div>

            <div className="bg-white rounded-2xl border-2 border-gray-200 shadow-xl overflow-hidden">
              <div className={`p-8 border-l-8 ${workflowSteps[activeStep].color} transition-all duration-500`}>
                <div className="flex items-start gap-4 mb-6">
                  <div className="p-3 bg-gray-100 rounded-lg">
                    {(() => {
                      const Icon = workflowSteps[activeStep].icon;
                      return <Icon className="w-8 h-8 text-gray-700" />;
                    })()}
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-bold text-gray-500 mb-1">
                      STEP {workflowSteps[activeStep].id} OF {workflowSteps.length}
                    </div>
                    <h3 className="text-3xl font-bold text-gray-900 mb-2">
                      {workflowSteps[activeStep].title}
                    </h3>
                    <p className="text-gray-600 text-lg">
                      {workflowSteps[activeStep].description}
                    </p>
                  </div>
                  <div className="px-4 py-2 bg-amber-100 rounded-lg">
                    <div className="text-xs text-amber-800 font-medium">Duration</div>
                    <div className="text-sm font-bold text-amber-900">
                      {workflowSteps[activeStep].duration}
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                      <AlertCircle className="w-5 h-5 text-amber-600" />
                      Process Steps
                    </h4>
                    <ul className="space-y-2">
                      {workflowSteps[activeStep].subSteps.map((subStep, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
                          <span className="text-amber-600 mt-0.5">•</span>
                          <span>{subStep}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                      <FileCheck className="w-5 h-5 text-green-600" />
                      Outputs Generated
                    </h4>
                    <ul className="space-y-2">
                      {workflowSteps[activeStep].outputs.map((output, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
                          <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                          <span>{output}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 px-8 py-4 flex items-center justify-between">
                <button
                  onClick={() => setActiveStep((activeStep - 1 + workflowSteps.length) % workflowSteps.length)}
                  className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 transition font-medium"
                >
                  ← Previous Step
                </button>
                <div className="text-sm text-gray-600">
                  Click any step above or use navigation buttons
                </div>
                <button
                  onClick={() => setActiveStep((activeStep + 1) % workflowSteps.length)}
                  className="px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition font-medium"
                >
                  Next Step →
                </button>
              </div>
            </div>
          </>
        )}

        <div className="mt-8 bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-8 text-white">
          <h3 className="text-2xl font-bold mb-4">Parallel Processing at Scale</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <div className="text-3xl font-bold text-amber-400 mb-2">20-25k+</div>
              <div className="text-gray-300 text-sm">
                Potential parallel instances with optimal infrastructure
              </div>
            </div>
            <div>
              <div className="text-3xl font-bold text-green-400 mb-2">24/7</div>
              <div className="text-gray-300 text-sm">
                Continuous operation for rapid production
              </div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-400 mb-2">~20 min</div>
              <div className="text-gray-300 text-sm">
                Average time per complete multilingual resource
              </div>
            </div>
          </div>
          <div className="mt-6 pt-6 border-t border-gray-700">
            <p className="text-gray-300 leading-relaxed">
              With optimal infrastructure and resources, this system could potentially scale to 50k, 100k, or even higher
              parallel process counts. The actual capacity would depend on available cloud computing resources and budget.
              These numbers represent potential capabilities - with the right support, the system could process educational
              content at truly massive scale while maintaining quality through intelligent automation.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
