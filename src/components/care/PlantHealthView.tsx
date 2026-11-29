import React from 'react';
import { ScanHistoryItem } from '../../types';
import { useTranslation } from '../../i18n/LanguageContext';

interface PlantHealthViewProps {
  onBack: () => void;
  recentScans?: ScanHistoryItem[];
}

export const PlantHealthView: React.FC<PlantHealthViewProps> = ({
  onBack
}) => {
  const { t } = useTranslation();

  return (
    <div className="space-y-6 pb-28">
      {/* Top navigation */}
      <button
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm font-semibold text-[#006b5e] hover:text-[#005046] transition-colors cursor-pointer"
      >
        <span className="material-symbols-outlined text-lg">arrow_back</span>
        <span>{t('care.tool.backToHub')}</span>
      </button>

      {/* Tool Header */}
      <div className="bg-gradient-to-br from-rose-500/10 via-rose-500/5 to-transparent border border-rose-200/80 rounded-2xl p-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-rose-500/20 text-rose-700 flex items-center justify-center flex-shrink-0">
            <span className="material-symbols-outlined text-2xl">health_and_safety</span>
          </div>
          <div>
            <h1 className="text-lg font-bold text-[#191c1d]">{t('health.title')}</h1>
            <p className="text-xs text-[#526360]">{t('health.desc')}</p>
          </div>
        </div>
      </div>

      {/* Section Under Development Notice */}
      <div className="bg-white rounded-2xl p-8 border border-[#e1e3e4] text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center mx-auto">
          <span className="material-symbols-outlined text-3xl">construction</span>
        </div>
        <p className="text-sm font-semibold text-[#191c1d] max-w-sm mx-auto leading-relaxed">
          {t('health.inDevelopment')}
        </p>
        <div className="pt-2">
          <button
            onClick={onBack}
            className="px-5 py-2.5 rounded-xl bg-[#006b5e] text-white text-xs font-bold hover:bg-[#005046] active:scale-95 transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <span className="material-symbols-outlined text-base">arrow_back</span>
            <span>{t('care.tool.backToHub')}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
