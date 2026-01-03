import React, { useState, useRef, useEffect } from 'react';
import { ArrowLeft, Clock, Pause, Pencil, RefreshCw, Film, Image, CheckCircle, AlertTriangle, XCircle, ChevronDown, ExternalLink, Copy, Instagram, Facebook, Search, Filter, Download, MoreVertical } from 'lucide-react';
import { Profile } from '../types';
import { useTheme } from '../contexts/ThemeContext';

interface ProfileDetailProps {
  profile: Profile;
  onBack: () => void;
}

export const ProfileDetail: React.FC<ProfileDetailProps> = ({ profile, onBack }) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [moreDetailsOpen, setMoreDetailsOpen] = useState(false);
  const [extractionConfigOpen, setExtractionConfigOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [actionsMenuOpen, setActionsMenuOpen] = useState(false);
  const actionsMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (actionsMenuRef.current && !actionsMenuRef.current.contains(event.target as Node)) {
        setActionsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const profileData = {
    bio: profile.bio || "No bio available",
    externalLink: profile.externalLink || "",
    instagramId: profile.instagramId || "N/A",
    facebookId: profile.facebookId || "N/A",
    addedDate: profile.addedDate || "N/A",
    lastSyncedAgo: profile.lastScraped || "N/A",
    storiesItems: profile.storiesItems || 0,
    postsItems: profile.postsItems || 0,
    successRate: profile.successRate || 0,
    monitoringDays: profile.monitoringDays || 0,
    isVerified: profile.isVerified || false,
  };

  const mockRecentExtractions = [
    { id: 'EX10203', date: '02/01/2026', dateLabel: 'hoje', time: '14:22', type: 'STORY', items: 12, status: 'SUCCESS' },
    { id: 'EX10202', date: '02/01/2026', dateLabel: 'hoje', time: '08:15', type: 'POST', items: 3, status: 'SUCCESS' },
    { id: 'EX10201', date: '01/01/2026', dateLabel: 'ontem', time: '20:45', type: 'STORY', items: 8, status: 'SUCCESS' },
    { id: 'EX10200', date: '01/01/2026', dateLabel: 'ontem', time: '14:30', type: 'STORY', items: 15, status: 'FALLBACK' },
    { id: 'EX10199', date: '01/01/2026', dateLabel: 'ontem', time: '08:00', type: 'POST', items: 5, status: 'SUCCESS' },
    { id: 'EX10198', date: '25/12/2025', dateLabel: null, time: '20:15', type: 'STORY', items: 10, status: 'SUCCESS' },
    { id: 'EX10197', date: '25/12/2025', dateLabel: null, time: '14:00', type: 'POST', items: 2, status: 'SUCCESS' },
  ];

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const formatNumber = (num: number) => {
    if (num >= 1000) {
      return num.toLocaleString('pt-BR');
    }
    return num.toString();
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-5 sm:space-y-6">
      {/* Top Header Bar */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className={`inline-flex items-center gap-2 text-sm font-medium transition-all group ${
            isDark ? 'text-gray-500 hover:text-white' : 'text-gray-500 hover:text-gray-900'
          }`}
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
          <span>Voltar</span>
        </button>

        <div className="flex items-center gap-4">
          <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs border ${
            isDark 
              ? 'bg-zinc-800/50 border-zinc-700/50 text-gray-400' 
              : 'bg-gray-100 border-gray-200 text-gray-500'
          }`}>
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Last synced {profileData.lastSyncedAgo}</span>
          </div>

          {/* Actions Dropdown */}
          <div className="relative" ref={actionsMenuRef}>
            <button 
              onClick={() => setActionsMenuOpen(!actionsMenuOpen)}
              className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs uppercase tracking-wide transition-all border ${
                isDark 
                  ? 'bg-white text-zinc-900 border-white hover:bg-zinc-100' 
                  : 'bg-zinc-900 text-white border-zinc-900 hover:bg-zinc-800'
              }`}
              style={{ fontWeight: 600 }}
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="1" />
                <circle cx="12" cy="5" r="1" />
                <circle cx="12" cy="19" r="1" />
              </svg>
              AÇÕES
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${actionsMenuOpen ? 'rotate-180' : ''}`} />
            </button>

            {actionsMenuOpen && (
              <div className={`absolute right-0 mt-2 w-48 rounded-xl overflow-hidden shadow-2xl border z-50 ${
                isDark 
                  ? 'bg-zinc-900/95 border-zinc-700/50 backdrop-blur-xl' 
                  : 'bg-white/95 border-gray-200/50 backdrop-blur-xl'
              }`}>
                <div className="p-1">
                  <button 
                    onClick={() => { setActionsMenuOpen(false); }}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-medium transition-all ${
                      isDark 
                        ? 'text-white hover:bg-white/10' 
                        : 'text-gray-700 hover:bg-zinc-100'
                    }`}
                  >
                    <RefreshCw className="w-4 h-4" />
                    Extract Now
                  </button>
                  <button 
                    onClick={() => { setActionsMenuOpen(false); }}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-medium transition-all ${
                      isDark 
                        ? 'text-white hover:bg-white/10' 
                        : 'text-gray-700 hover:bg-zinc-100'
                    }`}
                  >
                    <Pause className="w-4 h-4" />
                    Pausar
                  </button>
                  <div className={`my-1 h-px ${isDark ? 'bg-zinc-700/50' : 'bg-gray-200'}`} />
                  <button 
                    onClick={() => { setActionsMenuOpen(false); }}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-medium transition-all ${
                      isDark 
                        ? 'text-white hover:bg-white/10' 
                        : 'text-gray-700 hover:bg-zinc-100'
                    }`}
                  >
                    <Pencil className="w-4 h-4" />
                    Editar
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left Column - Profile Card (15% wider = ~3.45 cols, using custom width) */}
        <div className={`lg:col-span-4 h-fit self-start rounded-xl border overflow-hidden backdrop-blur-sm ${
          isDark 
            ? 'bg-zinc-900/40 border-zinc-700/40' 
            : 'bg-white border-gray-200 shadow-sm'
        }`}>
          {/* Cover/Header with Status Badge */}
          <div className={`relative h-[88px] ${
            isDark 
              ? profile.status === 'ACTIVE'
                ? 'bg-gradient-to-r from-emerald-950 to-emerald-900/40'
                : profile.status === 'PAUSED'
                ? 'bg-gradient-to-r from-orange-950 to-orange-900/40'
                : 'bg-gradient-to-r from-red-950 to-red-900/40'
              : 'bg-gray-100'
          }`}>
            {/* Status Badge - vertically centered right */}
            <span className={`absolute top-1/2 right-4 -translate-y-1/2 inline-flex items-center px-3 py-1.5 rounded-md text-[11px] font-semibold ${
              profile.status === 'ACTIVE' 
                ? 'bg-emerald-500/20 text-emerald-400' 
                : profile.status === 'PAUSED' 
                ? 'bg-orange-500/20 text-orange-400' 
                : 'bg-red-500/20 text-red-400'
            }`}>
              {profile.status === 'ACTIVE' ? 'Ativo' : profile.status === 'PAUSED' ? 'Pausado' : 'Erro'}
            </span>
          </div>

          {/* Avatar */}
          <div className="px-5 -mt-12 relative flex items-end gap-3">
            <div className={`w-[88px] h-[88px] rounded-full p-[3px] flex-shrink-0 ${
              isDark ? 'bg-dark-800' : 'bg-white'
            }`}>
              <img 
                src={profile.avatarUrl} 
                alt={profile.username} 
                className="w-full h-full rounded-full object-cover"
              />
            </div>
          </div>

          {/* Profile Info */}
          <div className="px-5 pt-4 pb-4">
            {/* Name with Verified Badge */}
            <div className="flex items-center gap-2">
              <h2 className={`font-bold text-lg tracking-tight ${isDark ? 'text-white' : 'text-gray-900'}`}>
                {profile.fullName}
              </h2>
              {profileData.isVerified && (
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" fill="#0095F6"/>
                  <path d="M9 12l2 2 4-4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </div>

            {/* Username with Instagram Link - Tag style */}
            <a 
              href={`https://instagram.com/${profile.username}`}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center mt-1 p-1.5 rounded-lg text-[12px] transition-colors ${
                isDark 
                  ? 'bg-dark-700 text-gray-300 hover:text-white' 
                  : 'bg-gray-100 text-gray-600 hover:text-gray-900'
              }`}
            >
              @{profile.username}
            </a>

            {/* Bio Section */}
            <div className="mt-4">
              <h3 className={`text-[11px] font-semibold uppercase tracking-wide mb-1 ${
                isDark ? 'text-gray-500' : 'text-gray-400'
              }`}>
                BIO
              </h3>
              <p className={`text-sm leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                {(() => {
                  const maxChars = 37;
                  const words = profileData.bio.split(' ');
                  let lines: string[] = [];
                  let currentLine = '';
                  
                  words.forEach((word) => {
                    if ((currentLine + ' ' + word).trim().length <= maxChars) {
                      currentLine = (currentLine + ' ' + word).trim();
                    } else {
                      if (currentLine) lines.push(currentLine);
                      currentLine = word;
                    }
                  });
                  if (currentLine) lines.push(currentLine);
                  
                  return lines.map((line, i) => (
                    <React.Fragment key={i}>
                      {line}
                      {i < lines.length - 1 && <br />}
                    </React.Fragment>
                  ));
                })()}
              </p>
            </div>

            {/* External Link */}
            <div className="mt-4">
              <h3 className={`text-[11px] font-semibold uppercase tracking-wide mb-1 ${
                isDark ? 'text-gray-500' : 'text-gray-400'
              }`}>
                EXTERNAL LINK
              </h3>
              <a 
                href={`https://${profileData.externalLink}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-blue-500 hover:text-blue-400 transition-colors"
              >
                {profileData.externalLink}
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Accordion: Mais Detalhes */}
          <div className={`border-t ${isDark ? 'border-dark-700/60' : 'border-gray-100'}`}>
            <button 
              onClick={() => setMoreDetailsOpen(!moreDetailsOpen)}
              className={`w-full px-5 py-3.5 flex items-center justify-between text-[13px] font-bold transition-colors ${
                isDark ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <span>DETALHES DO PERFIL</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${moreDetailsOpen ? 'rotate-180' : ''}`} />
            </button>
            {moreDetailsOpen && (
              <div className={`px-5 pb-4 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                <div className="space-y-3">
                  {/* Category */}
                  <div className="flex items-center justify-between h-[19px]">
                    <span className="text-[12px] font-semibold">Category</span>
                    <span className={`inline-flex items-center px-1.5 py-0.5 rounded text-[11px] font-medium ${
                      isDark ? 'bg-gray-500/20 text-gray-300' : 'bg-gray-100 text-gray-700'
                    }`}>
                      Criador de conteúdo
                    </span>
                  </div>
                  {/* Verification */}
                  <div className="flex items-center justify-between h-[19px]">
                    <span className="text-[12px] font-semibold">Verification</span>
                    <span className={`inline-flex items-center px-1.5 py-0.5 rounded text-[11px] font-medium ${
                      profileData.isVerified 
                        ? 'bg-blue-500/20 text-blue-400' 
                        : 'bg-gray-500/20 text-gray-400'
                    }`}>
                      {profileData.isVerified ? 'Verified' : 'Not Verified'}
                    </span>
                  </div>
                  {/* Posts */}
                  <div className="flex items-center justify-between h-[19px]">
                    <span className="text-[12px] font-semibold">Posts</span>
                    <span className={`text-[11px] ${isDark ? 'text-white' : 'text-gray-900'}`}>
                      {(profile.postsCount || 1240).toLocaleString('pt-BR')}
                    </span>
                  </div>
                  {/* Followers */}
                  <div className="flex items-center justify-between h-[19px]">
                    <span className="text-[12px] font-semibold">Followers</span>
                    <span className={`text-[11px] ${isDark ? 'text-white' : 'text-gray-900'}`}>
                      {(() => {
                        const count = profile.followersCount || 452000;
                        if (count >= 1000000) return (count / 1000000).toFixed(1) + 'M';
                        if (count >= 1000) return (count / 1000).toFixed(1) + 'k';
                        return count.toString();
                      })()}
                    </span>
                  </div>
                  {/* Following */}
                  <div className="flex items-center justify-between h-[19px]">
                    <span className="text-[12px] font-semibold">Following</span>
                    <span className={`text-[11px] ${isDark ? 'text-white' : 'text-gray-900'}`}>
                      {(() => {
                        const count = profile.followingCount || 1200;
                        if (count >= 1000000) return (count / 1000000).toFixed(1) + 'M';
                        if (count >= 1000) return (count / 1000).toFixed(1) + 'k';
                        return count.toString();
                      })()}
                    </span>
                  </div>
                  {/* Engagement */}
                  <div className="flex items-center justify-between h-[19px]">
                    <span className="text-[12px] font-semibold">Engagement</span>
                    <span className="text-[11px] text-emerald-400">
                      {profile.engagementRate || '3.2'}%
                    </span>
                  </div>
                  {/* Insta ID */}
                  <div className="flex items-center justify-between h-[19px]">
                    <span className="text-[12px] font-semibold">Insta ID</span>
                    <button 
                      onClick={() => copyToClipboard(profileData.instagramId)}
                      className={`inline-flex items-center px-1.5 py-0.5 rounded text-[11px] font-medium cursor-pointer hover:opacity-80 ${
                        isDark ? 'bg-gray-500/20 text-gray-300' : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {profileData.instagramId}
                    </button>
                  </div>
                  {/* FB ID */}
                  <div className="flex items-center justify-between h-[19px]">
                    <span className="text-[12px] font-semibold">FB ID</span>
                    <button 
                      onClick={() => copyToClipboard(profileData.facebookId)}
                      className={`inline-flex items-center px-1.5 py-0.5 rounded text-[11px] font-medium cursor-pointer hover:opacity-80 ${
                        isDark ? 'bg-gray-500/20 text-gray-300' : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {profileData.facebookId}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Accordion: Extraction Config */}
          <div className={`border-t ${isDark ? 'border-dark-700/60' : 'border-gray-100'}`}>
            <button 
              onClick={() => setExtractionConfigOpen(!extractionConfigOpen)}
              className={`w-full px-5 py-3.5 flex items-center justify-between text-[13px] font-bold transition-colors ${
                isDark ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <span>DETALHES DE EXTRAÇÃO</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${extractionConfigOpen ? 'rotate-180' : ''}`} />
            </button>
            {extractionConfigOpen && (
              <div className={`px-5 pb-4 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                <div className="space-y-3">
                  {/* Story Frequency */}
                  <div className="flex items-center justify-between h-[19px]">
                    <span className="text-[12px] font-semibold">Story Frequency</span>
                    <span className={`text-[11px] font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>High</span>
                  </div>
                  {/* Post Frequency */}
                  <div className="flex items-center justify-between h-[19px]">
                    <span className="text-[12px] font-semibold">Post Frequency</span>
                    <span className={`text-[11px] font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>Medium</span>
                  </div>
                  {/* Enabled Types */}
                  <div className="flex items-center justify-between h-[19px]">
                    <span className="text-[12px] font-semibold">Enabled Types</span>
                    <div className="flex items-center gap-1.5">
                      <span className={`inline-flex items-center px-1.5 py-0.5 rounded text-[11px] font-medium ${
                        isDark ? 'bg-gray-500/20 text-gray-300' : 'bg-gray-100 text-gray-700'
                      }`}>
                        Story
                      </span>
                      <span className={`inline-flex items-center px-1.5 py-0.5 rounded text-[11px] font-medium ${
                        isDark ? 'bg-gray-500/20 text-gray-300' : 'bg-gray-100 text-gray-700'
                      }`}>
                        Post
                      </span>
                    </div>
                  </div>
                  {/* Adicionado em */}
                  <div className="flex items-center justify-between h-[19px]">
                    <span className="text-[12px] font-semibold">Adicionado em</span>
                    <span className={`text-[11px] font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>
                      {profileData.addedDate}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>

        </div>

        {/* Right Column - Stats + Activity Table */}
        <div className="lg:col-span-8 flex flex-col gap-5">
          {/* Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Stories Items */}
            <div className={`rounded-xl border p-5 backdrop-blur-sm ${
              isDark 
                ? 'bg-zinc-900/40 border-zinc-700/40' 
                : 'bg-white border-gray-200 shadow-sm'
            }`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className={`text-2xl font-bold tracking-tight ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    {formatNumber(profileData.storiesItems)}
                  </p>
                  <p className={`text-[10px] font-semibold uppercase tracking-wider mt-1 ${
                    isDark ? 'text-gray-500' : 'text-gray-500'
                  }`}>
                    STORIES ITENS
                  </p>
                </div>
                <Film className={`w-5 h-5 ${isDark ? 'text-gray-400' : 'text-gray-500'}`} />
              </div>
            </div>

            {/* Posts Items */}
            <div className={`rounded-xl border p-5 backdrop-blur-sm ${
              isDark 
                ? 'bg-zinc-900/40 border-zinc-700/40' 
                : 'bg-white border-gray-200 shadow-sm'
            }`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className={`text-2xl font-bold tracking-tight ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    {formatNumber(profileData.postsItems)}
                  </p>
                  <p className={`text-[10px] font-semibold uppercase tracking-wider mt-1 ${
                    isDark ? 'text-gray-500' : 'text-gray-500'
                  }`}>
                    POSTS ITENS
                  </p>
                </div>
                <Image className={`w-5 h-5 ${isDark ? 'text-gray-400' : 'text-gray-500'}`} />
              </div>
            </div>

            {/* Success Rate */}
            <div className={`rounded-xl border p-5 backdrop-blur-sm ${
              isDark 
                ? 'bg-zinc-900/40 border-zinc-700/40' 
                : 'bg-white border-gray-200 shadow-sm'
            }`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className={`text-2xl font-bold tracking-tight ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    {profileData.successRate}%
                  </p>
                  <p className={`text-[10px] font-semibold uppercase tracking-wider mt-1 ${
                    isDark ? 'text-gray-500' : 'text-gray-500'
                  }`}>
                    SUCCESS RATE
                  </p>
                </div>
                <CheckCircle className={`w-5 h-5 ${isDark ? 'text-gray-400' : 'text-gray-500'}`} />
              </div>
            </div>

            {/* Monitoring Days */}
            <div className={`rounded-xl border p-5 backdrop-blur-sm ${
              isDark 
                ? 'bg-zinc-900/40 border-zinc-700/40' 
                : 'bg-white border-gray-200 shadow-sm'
            }`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className={`text-2xl font-bold tracking-tight ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    {profileData.monitoringDays}
                  </p>
                  <p className={`text-[10px] font-semibold uppercase tracking-wider mt-1 ${
                    isDark ? 'text-gray-500' : 'text-gray-500'
                  }`}>
                    MON. DAYS
                  </p>
                </div>
                <Clock className={`w-5 h-5 ${isDark ? 'text-gray-400' : 'text-gray-500'}`} />
              </div>
            </div>
          </div>

          {/* Extraction Log Table */}
          <div className={`rounded-xl border overflow-hidden backdrop-blur-sm ${
            isDark 
              ? 'bg-zinc-900/40 border-zinc-700/40' 
              : 'bg-white border-gray-200 shadow-sm'
          }`}>
            {/* Table Header */}
            <div className={`px-6 py-4 flex items-center justify-between ${
              isDark ? 'border-b border-zinc-700/40' : 'border-b border-gray-100'
            }`}>
              <div>
                <h3 className={`font-bold text-sm tracking-tight ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  Extraction Log
                </h3>
                <p className={`text-xs mt-0.5 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                  Real-time extraction activity and status
                </p>
              </div>
              <div className="flex items-center gap-2">
                <div className={`relative ${isDark ? '' : ''}`}>
                  <Search className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${
                    isDark ? 'text-gray-500' : 'text-gray-400'
                  }`} />
                  <input 
                    type="text"
                    placeholder="Search logs..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className={`pl-9 pr-4 py-2 rounded-lg text-sm w-48 outline-none transition-colors ${
                      isDark 
                        ? 'bg-dark-700 border border-dark-600 text-white placeholder:text-gray-500 focus:border-gray-500' 
                        : 'bg-gray-50 border border-gray-200 text-gray-900 placeholder:text-gray-400 focus:border-gray-300'
                    }`}
                  />
                </div>
                <button className={`p-2 rounded-lg transition-colors ${
                  isDark 
                    ? 'bg-dark-700 text-gray-400 hover:text-white hover:bg-dark-600' 
                    : 'bg-gray-50 text-gray-500 hover:text-gray-700 hover:bg-gray-100'
                }`}>
                  <Filter className="w-4 h-4" />
                </button>
                <button className={`p-2 rounded-lg transition-colors ${
                  isDark 
                    ? 'bg-dark-700 text-gray-400 hover:text-white hover:bg-dark-600' 
                    : 'bg-gray-50 text-gray-500 hover:text-gray-700 hover:bg-gray-100'
                }`}>
                  <Download className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className={isDark ? 'bg-dark-700/30' : 'bg-gray-50/80'}>
                    <th className={`px-6 py-3 text-left text-[10px] font-bold uppercase tracking-wider ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                      ID
                    </th>
                    <th className={`px-6 py-3 text-left text-[10px] font-bold uppercase tracking-wider ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                      DATA
                    </th>
                    <th className={`px-6 py-3 text-left text-[10px] font-bold uppercase tracking-wider ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                      HORARIO
                    </th>
                    <th className={`px-6 py-3 text-center text-[10px] font-bold uppercase tracking-wider ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                      TYPE
                    </th>
                    <th className={`px-6 py-3 text-center text-[10px] font-bold uppercase tracking-wider ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                      ITEMS
                    </th>
                    <th className={`px-6 py-3 text-center text-[10px] font-bold uppercase tracking-wider ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                      STATUS
                    </th>
                    <th className={`px-6 py-3 text-center text-[10px] font-bold uppercase tracking-wider ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                      STORAGE
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {mockRecentExtractions.map((extraction) => (
                    <tr 
                      key={extraction.id}
                      className={`transition-colors ${
                        isDark 
                          ? 'hover:bg-dark-700/40 border-b border-dark-700/50 last:border-b-0' 
                          : 'hover:bg-gray-50 border-b border-gray-100 last:border-b-0'
                      }`}
                    >
                      {/* ID Column */}
                      <td className="px-6 py-3.5">
                        <span className={`text-xs font-medium tabular-nums ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                          {extraction.id}
                        </span>
                      </td>

                      {/* Date Column */}
                      <td className="px-6 py-3.5">
                        <div>
                          <span className={`text-xs ${isDark ? 'text-white' : 'text-gray-900'}`}>
                            {extraction.date}
                          </span>
                          {extraction.dateLabel && (
                            <span className={`block text-xs ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                              ({extraction.dateLabel})
                            </span>
                          )}
                        </div>
                      </td>

                      {/* Time Column */}
                      <td className="px-6 py-3.5">
                        <span className={`text-xs tabular-nums ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                          {extraction.time}
                        </span>
                      </td>

                      {/* Type Column */}
                      <td className="px-6 py-3.5 text-center">
                        <span className={`inline-flex items-center px-3 py-1 rounded-md text-xs font-semibold ${
                          extraction.type === 'STORY' 
                            ? 'bg-purple-500/20 text-purple-400' 
                            : 'bg-blue-500/20 text-blue-400'
                        }`}>
                          {extraction.type === 'STORY' ? 'Story' : 'Post'}
                        </span>
                      </td>

                      {/* Items Column */}
                      <td className="px-6 py-3.5 text-center">
                        <span className={`text-xs font-medium tabular-nums ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                          {extraction.items.toString().padStart(2, '0')}
                        </span>
                      </td>

                      {/* Status Column */}
                      <td className="px-6 py-3.5 text-center">
                        <span className={`text-xs font-medium ${
                          extraction.status === 'SUCCESS' 
                            ? 'text-green-400' 
                            : extraction.status === 'FALLBACK'
                            ? 'text-orange-400'
                            : 'text-red-400'
                        }`}>
                          {extraction.status === 'SUCCESS' ? 'Success' : extraction.status === 'FALLBACK' ? 'Fallback' : 'Failed'}
                        </span>
                      </td>

                      {/* Storage Column */}
                      <td className="px-6 py-3.5 text-center">
                        <button className={`inline-flex items-center justify-center text-xs transition-colors ${
                          isDark ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-gray-700'
                        }`}>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Table Footer */}
            <div className={`px-6 py-3 text-center text-xs ${
              isDark ? 'text-gray-500 border-t border-dark-700/60' : 'text-gray-400 border-t border-gray-100'
            }`}>
              Acesse reports para histórico completo
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
