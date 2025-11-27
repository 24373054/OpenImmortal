import { useTranslations } from 'next-intl';
import { Header } from '@/components/Header';
import { CheckCircle2, Circle, Clock } from 'lucide-react';

export default function ProgressPage() {
  const t = useTranslations();

  const milestones = [
    { 
      name: '智能合约层', 
      status: 'in_progress', 
      progress: 70,
      description: '核心合约已链上部署'
    },
    { 
      name: 'AI-NPC系统', 
      status: 'in_progress', 
      progress: 50,
      description: 'prompt优化处理和本地版模型微调设计中'
    },
    { 
      name: '前端界面', 
      status: 'in_progress', 
      progress: 35,
      description: '3D界面扩展开发中'
    },
    { 
      name: '游戏内容层', 
      status: 'in_progress', 
      progress: 25,
      description: '剧情与核心玩法持续打磨中'
    },
    { 
      name: '开发者社区', 
      status: 'completed', 
      progress: 100,
      description: '社区平台已上线运行'
    },
    { 
      name: '测试网部署', 
      status: 'planned', 
      progress: 0,
      description: '计划中，待核心功能完善后进行'
    },
    { 
      name: '主网发布', 
      status: 'planned', 
      progress: 0,
      description: '最终目标，预计Q2 2025'
    },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle2 className="w-6 h-6 text-green-500" />;
      case 'in_progress':
        return <Clock className="w-6 h-6 text-yellow-500" />;
      default:
        return <Circle className="w-6 h-6 opacity-30" />;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed':
        return t('progress.completed');
      case 'in_progress':
        return t('progress.inProgress');
      default:
        return t('progress.planned');
    }
  };

  return (
    <>
      <Header />
      <main className="pt-20 sm:pt-24 pb-12 px-4 min-h-screen">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 sm:mb-8 animate-fade-in break-words">
            {t('progress.title')}
          </h1>

          <div className="glass rounded-2xl p-6 sm:p-8 mb-6 sm:mb-8">
            <h2 className="text-xl sm:text-2xl font-bold mb-4 break-words">{t('progress.overview')}</h2>
            <p className="text-sm sm:text-base opacity-70 mb-6 break-words">
              目前项目整体已经完整框架搭建，进入内容开发阶段
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-6">
              <div className="text-center">
                <div className="text-3xl sm:text-4xl font-bold mb-2">45%</div>
                <div className="text-xs sm:text-sm opacity-70">{t('progress.percentage')}</div>
              </div>
              <div className="text-center">
                <div className="text-3xl sm:text-4xl font-bold mb-2">5/7</div>
                <div className="text-xs sm:text-sm opacity-70">{t('progress.milestones')}</div>
              </div>
              <div className="text-center">
                <div className="text-3xl sm:text-4xl font-bold mb-2">Q1 2025</div>
                <div className="text-xs sm:text-sm opacity-70">{t('progress.currentPhase')}</div>
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 pt-4 border-t border-border-light dark:border-border-dark">
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold mb-1">70%</div>
                <div className="text-xs opacity-60">智能合约层</div>
              </div>
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold mb-1">50%</div>
                <div className="text-xs opacity-60">AI服务层</div>
              </div>
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold mb-1">35%</div>
                <div className="text-xs opacity-60">前端展示层</div>
              </div>
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold mb-1">25%</div>
                <div className="text-xs opacity-60">游戏内容层</div>
              </div>
            </div>
          </div>

          <div className="space-y-3 sm:space-y-4">
            {milestones.map((milestone, index) => (
              <div
                key={index}
                className="glass rounded-2xl p-5 sm:p-6 hover-lift transition-all animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2 gap-2">
                  <div className="flex items-center gap-2 sm:gap-3">
                    {getStatusIcon(milestone.status)}
                    <h3 className="text-base sm:text-lg md:text-xl font-bold break-words">{milestone.name}</h3>
                  </div>
                  <span className="text-xs sm:text-sm opacity-70 whitespace-nowrap">{milestone.progress}%</span>
                </div>
                <p className="text-xs sm:text-sm opacity-60 mb-3 ml-8 sm:ml-9 break-words">
                  {milestone.description}
                </p>
                <div className="w-full bg-black/10 dark:bg-white/10 rounded-full h-2">
                  <div
                    className="bg-current h-2 rounded-full transition-all duration-500"
                    style={{ width: `${milestone.progress}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
