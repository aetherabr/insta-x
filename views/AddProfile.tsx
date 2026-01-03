import React, { useState } from 'react';
import { Instagram, ArrowLeft, Check, Camera, Video, Clock, Zap, Eye } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { ContentType } from '../types';

interface AddProfileProps {
  onBack: () => void;
  onSave: (data: ProfileFormData) => void;
}

interface ProfileFormData {
  username: string;
  categories: ContentType[];
  storyFrequencyHours: number;
  postFrequencyHours: number;
}

export const AddProfile: React.FC<AddProfileProps> = ({ onBack, onSave }) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const [formData, setFormData] = useState<ProfileFormData>({
    username: '',
    categories: [],
    storyFrequencyHours: 12,
    postFrequencyHours: 24,
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: name.includes('Frequency') ? Number(value) : value }));
  };

  const toggleCategory = (category: ContentType) => {
    setFormData(prev => {
      const exists = prev.categories.includes(category);
      if (exists) {
        return { ...prev, categories: prev.categories.filter(c => c !== category) };
      } else {
        return { ...prev, categories: [...prev.categories, category] };
      }
    });
  };

  const handleSubmit = () => {
    if (formData.username && formData.categories.length > 0) {
      onSave(formData);
    }
  };

  const isValid = formData.username.length > 0 && formData.categories.length > 0;

  const getFrequencyLabel = (hours: number) => {
    if (hours === 6) return 'Alta (a cada 6 horas)';
    if (hours === 12) return 'Média (a cada 12 horas)';
    return 'Baixa (a cada 24 horas)';
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 min-h-full">
      <div className="max-w-7xl mx-auto">
        <button
          onClick={onBack}
          className={`inline-flex items-center gap-2 text-sm font-medium mb-6 transition-colors ${
            isDark ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-gray-900'
          }`}
        >
          <ArrowLeft className="w-4 h-4" />
          Voltar para Perfis
        </button>

        <div className="mb-8">
          <h1 className={`text-xl sm:text-2xl font-bold tracking-tight ${isDark ? 'text-white' : 'text-gray-900'}`}>
            Adicionar Novo Perfil
          </h1>
          <p className={`mt-2 text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
            Configure os parâmetros para monitoramento e extração de conteúdo.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className={`rounded-xl border p-6 ${
              isDark 
                ? 'bg-zinc-900/40 border-zinc-800 backdrop-blur-sm' 
                : 'bg-white border-gray-200 shadow-sm'
            }`}>
              <div className="flex items-center gap-3 mb-6">
                <div className={`p-2 rounded-lg ${isDark ? 'bg-zinc-800' : 'bg-gray-100'}`}>
                  <Instagram className="w-5 h-5 text-brand-yellow" />
                </div>
                <div>
                  <h2 className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    Perfil do Instagram
                  </h2>
                  <p className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                    Informe o usuário que será monitorado
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                    Nome de usuário <span className="text-brand-yellow">*</span>
                  </label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <span className={`font-semibold ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>@</span>
                    </div>
                    <input
                      name="username"
                      value={formData.username}
                      onChange={handleInputChange}
                      type="text"
                      placeholder="username"
                      className={`w-full border rounded-xl pl-10 pr-4 py-3 focus:ring-2 focus:ring-brand-yellow/20 outline-none transition-all text-sm ${
                        isDark
                          ? 'bg-zinc-900 border-zinc-700 text-white placeholder-gray-600 focus:border-brand-yellow'
                          : 'bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400 focus:border-brand-yellow'
                      }`}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className={`rounded-xl border p-6 ${
              isDark 
                ? 'bg-zinc-900/40 border-zinc-800 backdrop-blur-sm' 
                : 'bg-white border-gray-200 shadow-sm'
            }`}>
              <div className="flex items-center gap-3 mb-6">
                <div className={`p-2 rounded-lg ${isDark ? 'bg-zinc-800' : 'bg-gray-100'}`}>
                  <Zap className="w-5 h-5 text-brand-yellow" />
                </div>
                <div>
                  <h2 className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    Formato de Conteúdo
                  </h2>
                  <p className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                    Selecione os tipos de conteúdo para extrair
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => toggleCategory('STORY')}
                  className={`relative flex items-center gap-4 p-4 rounded-xl border-2 transition-all ${
                    formData.categories.includes('STORY')
                      ? 'border-brand-yellow bg-brand-yellow/10'
                      : isDark
                        ? 'border-zinc-700 bg-zinc-900/50 hover:border-zinc-600'
                        : 'border-gray-200 bg-gray-50 hover:border-gray-300'
                  }`}
                >
                  <div className={`p-3 rounded-xl ${
                    formData.categories.includes('STORY')
                      ? 'bg-brand-yellow text-dark-900'
                      : isDark ? 'bg-zinc-800 text-gray-400' : 'bg-gray-200 text-gray-500'
                  }`}>
                    <Camera className="w-5 h-5" />
                  </div>
                  <div className="text-left flex-1">
                    <p className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>Stories</p>
                    <p className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                      Conteúdo temporário de 24h
                    </p>
                  </div>
                  {formData.categories.includes('STORY') && (
                    <div className="absolute top-3 right-3">
                      <div className="w-5 h-5 rounded-full bg-brand-yellow flex items-center justify-center">
                        <Check className="w-3 h-3 text-dark-900" />
                      </div>
                    </div>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => toggleCategory('POST')}
                  className={`relative flex items-center gap-4 p-4 rounded-xl border-2 transition-all ${
                    formData.categories.includes('POST')
                      ? 'border-brand-yellow bg-brand-yellow/10'
                      : isDark
                        ? 'border-zinc-700 bg-zinc-900/50 hover:border-zinc-600'
                        : 'border-gray-200 bg-gray-50 hover:border-gray-300'
                  }`}
                >
                  <div className={`p-3 rounded-xl ${
                    formData.categories.includes('POST')
                      ? 'bg-brand-yellow text-dark-900'
                      : isDark ? 'bg-zinc-800 text-gray-400' : 'bg-gray-200 text-gray-500'
                  }`}>
                    <Video className="w-5 h-5" />
                  </div>
                  <div className="text-left flex-1">
                    <p className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>Posts & Reels</p>
                    <p className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                      Fotos, carrosséis e vídeos
                    </p>
                  </div>
                  {formData.categories.includes('POST') && (
                    <div className="absolute top-3 right-3">
                      <div className="w-5 h-5 rounded-full bg-brand-yellow flex items-center justify-center">
                        <Check className="w-3 h-3 text-dark-900" />
                      </div>
                    </div>
                  )}
                </button>
              </div>
            </div>

            <div className={`rounded-xl border p-6 ${
              isDark 
                ? 'bg-zinc-900/40 border-zinc-800 backdrop-blur-sm' 
                : 'bg-white border-gray-200 shadow-sm'
            }`}>
              <div className="flex items-center gap-3 mb-6">
                <div className={`p-2 rounded-lg ${isDark ? 'bg-zinc-800' : 'bg-gray-100'}`}>
                  <Clock className="w-5 h-5 text-brand-yellow" />
                </div>
                <div>
                  <h2 className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    Frequência de Extração
                  </h2>
                  <p className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                    Configure a periodicidade de cada tipo de conteúdo
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                    Frequência de Stories
                  </label>
                  <select
                    name="storyFrequencyHours"
                    value={formData.storyFrequencyHours}
                    onChange={handleInputChange}
                    className={`w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-brand-yellow/20 outline-none transition-all text-sm cursor-pointer ${
                      isDark
                        ? 'bg-zinc-900 border-zinc-700 text-white focus:border-brand-yellow'
                        : 'bg-gray-50 border-gray-200 text-gray-900 focus:border-brand-yellow'
                    }`}
                  >
                    <option value={6}>Alta (a cada 6 horas)</option>
                    <option value={12}>Média (a cada 12 horas)</option>
                    <option value={24}>Baixa (a cada 24 horas)</option>
                  </select>
                  <p className={`text-xs mt-2 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                    Stories expiram em 24h, recomendamos frequência alta
                  </p>
                </div>

                <div>
                  <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                    Frequência de Posts
                  </label>
                  <select
                    name="postFrequencyHours"
                    value={formData.postFrequencyHours}
                    onChange={handleInputChange}
                    className={`w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-brand-yellow/20 outline-none transition-all text-sm cursor-pointer ${
                      isDark
                        ? 'bg-zinc-900 border-zinc-700 text-white focus:border-brand-yellow'
                        : 'bg-gray-50 border-gray-200 text-gray-900 focus:border-brand-yellow'
                    }`}
                  >
                    <option value={6}>Alta (a cada 6 horas)</option>
                    <option value={12}>Média (a cada 12 horas)</option>
                    <option value={24}>Baixa (a cada 24 horas)</option>
                  </select>
                  <p className={`text-xs mt-2 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                    Posts são permanentes, frequência média é suficiente
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className={`rounded-xl border p-6 sticky top-6 ${
              isDark 
                ? 'bg-zinc-900/40 border-zinc-800 backdrop-blur-sm' 
                : 'bg-white border-gray-200 shadow-sm'
            }`}>
              <div className="flex items-center gap-3 mb-6">
                <div className={`p-2 rounded-lg ${isDark ? 'bg-zinc-800' : 'bg-gray-100'}`}>
                  <Eye className="w-5 h-5 text-brand-yellow" />
                </div>
                <div>
                  <h2 className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    Preview
                  </h2>
                  <p className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                    Resumo da configuração
                  </p>
                </div>
              </div>

              <div className="space-y-5">
                <div className={`p-4 rounded-xl ${isDark ? 'bg-zinc-800/50' : 'bg-gray-50'}`}>
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                      isDark ? 'bg-zinc-700' : 'bg-gray-200'
                    }`}>
                      {formData.username ? (
                        <span className={`text-lg font-bold ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                          {formData.username.charAt(0).toUpperCase()}
                        </span>
                      ) : (
                        <Instagram className={`w-5 h-5 ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={`font-semibold truncate ${isDark ? 'text-white' : 'text-gray-900'}`}>
                        {formData.username ? `@${formData.username}` : 'Usuário não definido'}
                      </p>
                      <p className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                        instagram.com/{formData.username || '...'}
                      </p>
                    </div>
                  </div>
                </div>

                <div className={`h-px ${isDark ? 'bg-zinc-800' : 'bg-gray-200'}`} />

                <div>
                  <p className={`text-xs font-medium uppercase tracking-wider mb-3 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                    Tipos de Conteúdo
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {formData.categories.length > 0 ? (
                      formData.categories.map(cat => (
                        <span
                          key={cat}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium ${
                            cat === 'STORY'
                              ? 'bg-purple-500/20 text-purple-400'
                              : 'bg-blue-500/20 text-blue-400'
                          }`}
                        >
                          {cat === 'STORY' ? <Camera className="w-3 h-3" /> : <Video className="w-3 h-3" />}
                          {cat === 'STORY' ? 'Stories' : 'Posts & Reels'}
                        </span>
                      ))
                    ) : (
                      <span className={`text-xs ${isDark ? 'text-gray-600' : 'text-gray-400'}`}>
                        Nenhum selecionado
                      </span>
                    )}
                  </div>
                </div>

                <div className={`h-px ${isDark ? 'bg-zinc-800' : 'bg-gray-200'}`} />

                <div>
                  <p className={`text-xs font-medium uppercase tracking-wider mb-3 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                    Frequência
                  </p>
                  <div className="space-y-2">
                    <div className={`flex items-center justify-between text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                      <span className="flex items-center gap-2">
                        <Camera className="w-3.5 h-3.5 text-purple-400" />
                        Stories
                      </span>
                      <span className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                        {getFrequencyLabel(formData.storyFrequencyHours)}
                      </span>
                    </div>
                    <div className={`flex items-center justify-between text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                      <span className="flex items-center gap-2">
                        <Video className="w-3.5 h-3.5 text-blue-400" />
                        Posts
                      </span>
                      <span className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                        {getFrequencyLabel(formData.postFrequencyHours)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className={`h-px ${isDark ? 'bg-zinc-800' : 'bg-gray-200'}`} />

                <div>
                  <p className={`text-xs font-medium uppercase tracking-wider mb-3 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                    Estimativa
                  </p>
                  <div className={`p-3 rounded-lg ${isDark ? 'bg-emerald-500/10 border border-emerald-500/20' : 'bg-emerald-50 border border-emerald-100'}`}>
                    <p className="text-emerald-400 text-xs font-medium">
                      ~{Math.round(24 / formData.storyFrequencyHours) + Math.round(24 / formData.postFrequencyHours)} extrações por dia
                    </p>
                  </div>
                </div>
              </div>

              <button
                onClick={handleSubmit}
                disabled={!isValid}
                className={`w-full mt-6 py-3 px-4 rounded-xl font-semibold text-sm transition-all flex items-center justify-center gap-2 ${
                  isValid
                    ? 'bg-brand-yellow text-dark-900 hover:bg-[#eebb20] shadow-lg shadow-brand-yellow/20'
                    : isDark
                      ? 'bg-zinc-800 text-gray-600 cursor-not-allowed'
                      : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                }`}
              >
                <Check className="w-4 h-4" />
                Salvar Perfil
              </button>

              {!isValid && (
                <p className={`text-xs text-center mt-3 ${isDark ? 'text-gray-600' : 'text-gray-400'}`}>
                  Preencha o usuário e selecione ao menos um tipo de conteúdo
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
