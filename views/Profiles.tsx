import React, { useState } from 'react';
import { Plus, Search, ArrowUpDown, Pencil, Trash2, Eye, ChevronDown, Activity, LayoutGrid, List, Layers, Database, Instagram, Clock } from 'lucide-react';
import { MOCK_PROFILES } from '../constants';
import { Profile } from '../types';
import { useTheme } from '../contexts/ThemeContext';

interface ProfilesProps {
  onViewProfile: (profile: Profile) => void;
  onAddProfile: () => void;
}

export const Profiles: React.FC<ProfilesProps> = ({ onViewProfile, onAddProfile }) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const [searchTerm, setSearchTerm] = useState('');
  const [profiles] = useState<Profile[]>(MOCK_PROFILES);
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortBy, setSortBy] = useState('Newest');
  const [viewMode, setViewMode] = useState<'table' | 'gallery'>('gallery');

  const filteredProfiles = profiles.filter(p => {
    const matchesSearch = p.username.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          p.fullName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || p.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-4 sm:space-y-6 lg:space-y-8 relative">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className={`text-xl sm:text-2xl font-bold tracking-tight ${isDark ? 'text-white' : 'text-gray-900'}`}>Monitored Profiles</h2>
          <p className={`mt-1 text-xs sm:text-sm tracking-tight ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Manage target accounts and extraction frequency.</p>
        </div>
        <button 
            onClick={onAddProfile}
            className="bg-brand-yellow text-dark-900 px-3 sm:px-4 py-2 rounded-lg font-bold hover:bg-[#eebb20] transition-colors flex items-center gap-2 tracking-tight shadow-lg shadow-brand-yellow/10 text-sm"
        >
          <Plus className="w-4 h-4" /> <span className="hidden sm:inline">Add</span> Profile
        </button>
      </div>

      {/* Filter Bar - Independent */}
      <div className={`p-4 rounded-lg border ${
        isDark ? 'bg-dark-800/50 border-dark-700' : 'bg-white border-gray-200 shadow-sm'
      }`}>
            {/* All filters in one row on large screens, wraps to 2 rows on smaller screens */}
            <div className="flex items-center gap-2 flex-wrap">
                {/* Search - Expandable */}
                <div className="relative group flex-1 min-w-[180px]">
                    <div className={`absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none ${
                      isDark ? 'bg-gradient-to-r from-brand-yellow/5 to-transparent' : 'bg-gradient-to-r from-amber-50 to-transparent'
                    }`} />
                    <Search className={`w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 z-10 transition-colors ${
                      isDark ? 'text-gray-500 group-hover:text-brand-yellow' : 'text-gray-400 group-hover:text-amber-600'
                    }`} />
                    <input 
                        type="text" 
                        placeholder="Search..." 
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className={`relative backdrop-blur-sm border rounded-lg pl-9 pr-4 py-2 text-sm outline-none transition-all w-full ${
                          isDark 
                            ? 'bg-dark-800/50 border-dark-600/50 text-white placeholder:text-gray-600 focus:border-brand-yellow/50 focus:ring-2 focus:ring-brand-yellow/20 hover:border-dark-500 hover:bg-dark-800' 
                            : 'bg-white border-gray-300 text-gray-900 placeholder:text-gray-400 focus:border-amber-500/50 focus:ring-2 focus:ring-amber-500/20 hover:border-gray-400'
                        }`}
                    />
                </div>

                {/* Status Filter */}
                <div className="relative group w-[calc(50%-4px)] sm:w-auto sm:min-w-[130px]">
                    <div className={`absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none ${
                      isDark ? 'bg-gradient-to-r from-brand-yellow/5 to-transparent' : 'bg-gradient-to-r from-amber-50 to-transparent'
                    }`} />
                    <Activity className={`w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 z-10 transition-colors ${
                      isDark ? 'text-gray-500 group-hover:text-brand-yellow' : 'text-gray-400 group-hover:text-amber-600'
                    }`} />
                    <select 
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className={`relative backdrop-blur-sm border rounded-lg pl-9 pr-10 py-2 text-sm appearance-none outline-none cursor-pointer transition-all w-full ${
                          isDark 
                            ? 'bg-dark-800/50 border-dark-600/50 text-white focus:border-brand-yellow/50 focus:ring-2 focus:ring-brand-yellow/20 hover:border-dark-500 hover:bg-dark-800' 
                            : 'bg-white border-gray-300 text-gray-900 focus:border-amber-500/50 focus:ring-2 focus:ring-amber-500/20 hover:border-gray-400'
                        }`}
                    >
                        <option value="All">All Status</option>
                        <option value="ACTIVE">Active</option>
                        <option value="PAUSED">Paused</option>
                        <option value="ERROR">Error</option>
                    </select>
                    <ChevronDown className={`w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none transition-colors ${
                      isDark ? 'text-gray-500 group-hover:text-gray-400' : 'text-gray-400 group-hover:text-gray-600'
                    }`} />
                </div>

                {/* Sort By */}
                <div className="relative group w-[calc(50%-4px)] sm:w-auto sm:min-w-[145px]">
                    <div className={`absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none ${
                      isDark ? 'bg-gradient-to-r from-brand-yellow/5 to-transparent' : 'bg-gradient-to-r from-amber-50 to-transparent'
                    }`} />
                    <ArrowUpDown className={`w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 z-10 transition-colors ${
                      isDark ? 'text-gray-500 group-hover:text-brand-yellow' : 'text-gray-400 group-hover:text-amber-600'
                    }`} />
                    <select 
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        className={`relative backdrop-blur-sm border rounded-lg pl-9 pr-10 py-2 text-sm appearance-none outline-none cursor-pointer transition-all w-full ${
                          isDark 
                            ? 'bg-dark-800/50 border-dark-600/50 text-white focus:border-brand-yellow/50 focus:ring-2 focus:ring-brand-yellow/20 hover:border-dark-500 hover:bg-dark-800' 
                            : 'bg-white border-gray-300 text-gray-900 focus:border-amber-500/50 focus:ring-2 focus:ring-amber-500/20 hover:border-gray-400'
                        }`}
                    >
                        <option value="Newest">Newest Added</option>
                        <option value="Oldest">Oldest Added</option>
                        <option value="Media">Media Count</option>
                        <option value="Name">Name (A-Z)</option>
                    </select>
                    <ChevronDown className={`w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none transition-colors ${
                      isDark ? 'text-gray-500 group-hover:text-gray-400' : 'text-gray-400 group-hover:text-gray-600'
                    }`} />
                </div>

                {/* View Toggle - Desktop only */}
                <div className={`hidden lg:flex items-center rounded-lg border p-0.5 flex-shrink-0 ${
                  isDark ? 'bg-dark-800/50 border-dark-600/50' : 'bg-gray-100 border-gray-200'
                }`}>
                    <button
                        onClick={() => setViewMode('gallery')}
                        className={`p-2 rounded-md transition-all ${
                          viewMode === 'gallery'
                            ? 'bg-brand-yellow text-dark-900'
                            : isDark 
                              ? 'text-gray-400 hover:text-white hover:bg-dark-700' 
                              : 'text-gray-500 hover:text-gray-900 hover:bg-gray-200'
                        }`}
                        title="Gallery View"
                    >
                        <LayoutGrid className="w-4 h-4" />
                    </button>
                    <button
                        onClick={() => setViewMode('table')}
                        className={`p-2 rounded-md transition-all ${
                          viewMode === 'table'
                            ? 'bg-brand-yellow text-dark-900'
                            : isDark 
                              ? 'text-gray-400 hover:text-white hover:bg-dark-700' 
                              : 'text-gray-500 hover:text-gray-900 hover:bg-gray-200'
                        }`}
                        title="Table View"
                    >
                        <List className="w-4 h-4" />
                    </button>
                </div>
            </div>
      </div>

      {/* Table View */}
      {viewMode === 'table' && (
      <div className={`border rounded-lg overflow-hidden ${
        isDark ? 'bg-dark-900 border-dark-700' : 'bg-white border-gray-200 shadow-sm'
      }`}>
        <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
                <thead className={`${isDark ? 'bg-dark-800/50 border-b border-dark-700' : 'bg-gray-50 border-b border-gray-200'}`}>
                    <tr>
                        <th className={`w-12 px-4 py-3 text-center ${isDark ? 'border-r border-dark-800' : 'border-r border-gray-100'} last:border-r-0`}>
                             <div className={`w-4 h-4 rounded border mx-auto cursor-pointer transition-colors ${
                               isDark ? 'border-dark-600 hover:border-gray-400' : 'border-gray-300 hover:border-gray-500'
                             }`}></div>
                        </th>
                        <th className={`px-4 py-3 text-xs font-medium uppercase tracking-wider text-center cursor-pointer group transition-colors ${
                          isDark ? 'text-gray-400 hover:text-white border-r border-dark-800' : 'text-gray-500 hover:text-gray-900 border-r border-gray-100'
                        } last:border-r-0`}>
                            <div className="flex items-center justify-center gap-2">User <ArrowUpDown className={`w-3 h-3 ${isDark ? 'text-dark-600 group-hover:text-gray-400' : 'text-gray-300 group-hover:text-gray-500'}`} /></div>
                        </th>
                        <th className={`px-4 py-3 text-xs font-medium uppercase tracking-wider text-center cursor-pointer group transition-colors ${
                          isDark ? 'text-gray-400 hover:text-white border-r border-dark-800' : 'text-gray-500 hover:text-gray-900 border-r border-gray-100'
                        } last:border-r-0`}>
                            <div className="flex items-center justify-center gap-2">Name <ArrowUpDown className={`w-3 h-3 ${isDark ? 'text-dark-600 group-hover:text-gray-400' : 'text-gray-300 group-hover:text-gray-500'}`} /></div>
                        </th>
                        <th className={`px-4 py-3 text-xs font-medium uppercase tracking-wider text-center cursor-pointer group transition-colors ${
                          isDark ? 'text-gray-400 hover:text-white border-r border-dark-800' : 'text-gray-500 hover:text-gray-900 border-r border-gray-100'
                        } last:border-r-0`}>
                             <div className="flex items-center justify-center gap-2">Monitoring <ArrowUpDown className={`w-3 h-3 ${isDark ? 'text-dark-600 group-hover:text-gray-400' : 'text-gray-300 group-hover:text-gray-500'}`} /></div>
                        </th>
                        <th className={`px-4 py-3 text-xs font-medium uppercase tracking-wider text-center cursor-pointer group transition-colors ${
                          isDark ? 'text-gray-400 hover:text-white border-r border-dark-800' : 'text-gray-500 hover:text-gray-900 border-r border-gray-100'
                        } last:border-r-0`}>
                             <div className="flex items-center justify-center gap-2">Status <ArrowUpDown className={`w-3 h-3 ${isDark ? 'text-dark-600 group-hover:text-gray-400' : 'text-gray-300 group-hover:text-gray-500'}`} /></div>
                        </th>
                        <th className={`px-4 py-3 text-xs font-medium uppercase tracking-wider text-center cursor-pointer group transition-colors ${
                          isDark ? 'text-gray-400 hover:text-white border-r border-dark-800' : 'text-gray-500 hover:text-gray-900 border-r border-gray-100'
                        } last:border-r-0`}>
                             <div className="flex items-center justify-center gap-2">Extracted Items <ArrowUpDown className={`w-3 h-3 ${isDark ? 'text-dark-600 group-hover:text-gray-400' : 'text-gray-300 group-hover:text-gray-500'}`} /></div>
                        </th>
                        <th className={`px-4 py-3 text-xs font-medium uppercase tracking-wider text-center cursor-pointer group transition-colors ${
                          isDark ? 'text-gray-400 hover:text-white border-r border-dark-800' : 'text-gray-500 hover:text-gray-900 border-r border-gray-100'
                        } last:border-r-0`}>
                             <div className="flex items-center justify-center gap-2">Last Scraped <ArrowUpDown className={`w-3 h-3 ${isDark ? 'text-dark-600 group-hover:text-gray-400' : 'text-gray-300 group-hover:text-gray-500'}`} /></div>
                        </th>
                        <th className={`px-4 py-3 text-xs font-medium uppercase tracking-wider text-center ${
                          isDark ? 'text-gray-400 border-r border-dark-800' : 'text-gray-500 border-r border-gray-100'
                        } last:border-r-0`}>
                            Action
                        </th>
                    </tr>
                </thead>
                <tbody className={`divide-y ${isDark ? 'divide-dark-800' : 'divide-gray-100'}`}>
                    {filteredProfiles.map((profile) => (
                        <tr key={profile.id} className={`h-16 group transition-colors ${
                          isDark ? 'bg-dark-900 hover:bg-dark-800/50' : 'bg-white hover:bg-gray-50'
                        }`}>
                            {/* Checkbox */}
                            <td className={`px-4 py-3 text-center ${isDark ? 'border-r border-dark-800' : 'border-r border-gray-100'} last:border-r-0`}>
                                <div className={`w-4 h-4 rounded border mx-auto cursor-pointer ${
                                  isDark ? 'border-dark-600 hover:border-brand-yellow' : 'border-gray-300 hover:border-amber-500'
                                }`}></div>
                            </td>

                            {/* Usuario */}
                            <td className={`px-4 py-3 ${isDark ? 'border-r border-dark-800' : 'border-r border-gray-100'} last:border-r-0`}>
                                <div className="flex items-center gap-3">
                                    <div className="relative w-8 h-8 flex-shrink-0">
                                        <img src={profile.avatarUrl} alt={profile.username} className={`w-8 h-8 rounded-full object-cover ${isDark ? 'bg-dark-800' : 'bg-gray-100'}`} />
                                        <div className={`absolute -bottom-1 -right-1 rounded-full p-0.5 ${isDark ? 'bg-dark-900' : 'bg-white'}`}>
                                            <Instagram className={`w-3 h-3 ${isDark ? 'text-gray-400' : 'text-gray-500'}`} />
                                        </div>
                                    </div>
                                    <span className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>@{profile.username}</span>
                                </div>
                            </td>

                            {/* Nome */}
                            <td className={`px-4 py-3 ${isDark ? 'border-r border-dark-800' : 'border-r border-gray-100'} last:border-r-0`}>
                                <span className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{profile.fullName}</span>
                            </td>

                            {/* Monitoramento */}
                            <td className={`px-4 py-3 ${isDark ? 'border-r border-dark-800' : 'border-r border-gray-100'} last:border-r-0`}>
                                <div className="flex gap-2">
                                    {profile.categories.includes('STORY') && (
                                        <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-semibold ${
                                          isDark 
                                            ? 'bg-dark-700/80 text-gray-300' 
                                            : 'bg-gray-100 text-gray-700'
                                        }`}>Story</span>
                                    )}
                                    {profile.categories.includes('POST') && (
                                        <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-semibold ${
                                          isDark 
                                            ? 'bg-dark-700/80 text-gray-300' 
                                            : 'bg-gray-100 text-gray-700'
                                        }`}>Post</span>
                                    )}
                                </div>
                            </td>

                            {/* Status */}
                            <td className={`px-4 py-3 ${isDark ? 'border-r border-dark-800' : 'border-r border-gray-100'} last:border-r-0`}>
                                <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-[9px] font-bold uppercase tracking-wide border ${
                                    profile.status === 'ACTIVE' ? 'border-green-500/40 text-green-400 bg-green-500/10' :
                                    profile.status === 'PAUSED' ? 'border-orange-500/40 text-orange-400 bg-orange-500/10' :
                                    'border-red-500/40 text-red-400 bg-red-500/10'
                                }`}>
                                    {profile.status}
                                </span>
                            </td>

                            {/* Total Extraido */}
                            <td className={`px-4 py-3 text-center ${isDark ? 'border-r border-dark-800' : 'border-r border-gray-100'} last:border-r-0`}>
                                <span className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{profile.totalMedia.toLocaleString()}</span>
                            </td>

                            {/* Ultima Extracao */}
                            <td className={`px-4 py-3 ${isDark ? 'border-r border-dark-800' : 'border-r border-gray-100'} last:border-r-0`}>
                                <span className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{profile.lastScraped}</span>
                            </td>

                            {/* Acoes */}
                            <td className={`px-4 py-3 ${isDark ? 'border-r border-dark-800' : 'border-r border-gray-100'} last:border-r-0`}>
                                <div className="flex items-center justify-end gap-3 opacity-60 group-hover:opacity-100 transition-opacity">
                                    <button 
                                        onClick={() => onViewProfile(profile)}
                                        className={`transition-colors ${isDark ? 'text-gray-400 hover:text-brand-yellow' : 'text-gray-500 hover:text-amber-600'}`} 
                                        title="View"
                                    >
                                        <Eye className="w-4 h-4" />
                                    </button>
                                    <button className={`transition-colors ${isDark ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-gray-900'}`} title="Edit">
                                        <Pencil className="w-4 h-4" />
                                    </button>
                                    <button className={`transition-colors ${isDark ? 'text-gray-400 hover:text-red-400' : 'text-gray-500 hover:text-red-600'}`} title="Delete">
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
      </div>
      )}

      {/* Gallery View */}
      {viewMode === 'gallery' && (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                {filteredProfiles.map((profile) => (
                    <div 
                        key={profile.id} 
                        className={`group rounded-xl border overflow-hidden transition-all duration-300 hover:shadow-2xl ${
                          isDark 
                            ? 'bg-dark-800 border-dark-600/60 hover:border-dark-500/80' 
                            : 'bg-white border-gray-200 hover:border-gray-300 shadow-sm hover:shadow-lg'
                        }`}
                    >
                        {/* Card Header - Avatar, Name, Status */}
                        <div className="px-6 py-3">
                            <div className="flex items-center gap-2.5">
                                {/* Avatar */}
                                <div className={`w-[52px] h-[52px] rounded-full p-[2px] flex-shrink-0 ${
                                  isDark ? 'bg-dark-600/80' : 'bg-gray-100'
                                }`}>
                                    <img 
                                        src={profile.avatarUrl} 
                                        alt={profile.username} 
                                        className={`w-full h-full rounded-full object-cover border-2 ${
                                          isDark ? 'border-dark-800' : 'border-white'
                                        }`} 
                                    />
                                </div>
                                {/* Name & Username */}
                                <div className="flex-1 min-w-0">
                                    <h4 className={`font-bold text-[13px] leading-tight truncate tracking-tight ${isDark ? 'text-white' : 'text-gray-900'}`}>
                                        {profile.fullName}
                                    </h4>
                                    <span className={`inline-flex items-center px-2 pt-0.5 pb-1 mt-1 rounded-md text-[11px] font-medium truncate ${
                                      isDark 
                                        ? 'bg-dark-700/80 text-gray-400' 
                                        : 'bg-gray-100 text-gray-600'
                                    }`}>
                                        @{profile.username}
                                    </span>
                                </div>
                                {/* Status Badge */}
                                <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-[9px] font-bold uppercase tracking-wide border flex-shrink-0 ${
                                    profile.status === 'ACTIVE' ? 'border-green-500/40 text-green-400 bg-green-500/10' :
                                    profile.status === 'PAUSED' ? 'border-orange-500/40 text-orange-400 bg-orange-500/10' :
                                    'border-red-500/40 text-red-400 bg-red-500/10'
                                }`}>
                                    {profile.status}
                                </span>
                            </div>
                        </div>

                        {/* Card Body - Data Rows */}
                        <div className={`px-6 py-4 space-y-3 ${
                          isDark ? 'border-t border-dark-700/40' : 'border-t border-gray-100'
                        }`}>
                            {/* Categories Row */}
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <Layers className={`w-[14px] h-[14px] ${isDark ? 'text-gray-600' : 'text-gray-400'}`} />
                                    <span className={`text-[10px] font-semibold uppercase tracking-wider ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>Categories</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    {profile.categories.includes('STORY') && (
                                        <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-semibold ${
                                          isDark 
                                            ? 'bg-dark-700/80 text-gray-300' 
                                            : 'bg-gray-100 text-gray-700'
                                        }`}>
                                            Story
                                        </span>
                                    )}
                                    {profile.categories.includes('POST') && (
                                        <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-semibold ${
                                          isDark 
                                            ? 'bg-dark-700/80 text-gray-300' 
                                            : 'bg-gray-100 text-gray-700'
                                        }`}>
                                            Post
                                        </span>
                                    )}
                                </div>
                            </div>

                            {/* Data Extracted Row */}
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <Database className={`w-[14px] h-[14px] ${isDark ? 'text-gray-600' : 'text-gray-400'}`} />
                                    <span className={`text-[10px] font-semibold uppercase tracking-wider ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>Extracted Items</span>
                                </div>
                                <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-semibold tabular-nums ${
                                  isDark 
                                    ? 'bg-dark-700/80 text-gray-300' 
                                    : 'bg-gray-100 text-gray-700'
                                }`}>
                                    {profile.totalMedia.toLocaleString()}
                                </span>
                            </div>

                            {/* Last Sync Row */}
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <Clock className={`w-[14px] h-[14px] ${isDark ? 'text-gray-600' : 'text-gray-400'}`} />
                                    <span className={`text-[10px] font-semibold uppercase tracking-wider ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>Last Sync</span>
                                </div>
                                <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-medium ${
                                  isDark 
                                    ? 'bg-dark-700/80 text-gray-300' 
                                    : 'bg-gray-100 text-gray-700'
                                }`}>
                                    {profile.lastScraped}
                                </span>
                            </div>
                        </div>

                        {/* Card Footer - Actions */}
                        <div className={`px-6 py-3 flex items-center gap-2 ${
                          isDark ? 'border-t border-dark-700/40' : 'border-t border-gray-100'
                        }`}>
                            {/* View Details Button */}
                            <button 
                                onClick={() => onViewProfile(profile)}
                                className={`flex-1 py-2 px-3 rounded-md border text-[10px] font-semibold uppercase tracking-wider transition-all ${
                                  isDark 
                                    ? 'border-dark-700/40 text-gray-500 hover:bg-dark-700 hover:text-white hover:border-dark-600' 
                                    : 'border-gray-100 text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                                }`}>
                                View Details
                            </button>
                            {/* Edit Button */}
                            <button className={`p-2 rounded-md transition-all ${
                              isDark 
                                ? 'text-gray-500 hover:bg-dark-700 hover:text-white' 
                                : 'text-gray-400 hover:bg-gray-50 hover:text-gray-900'
                            }`} title="Edit">
                                <Pencil className="w-[14px] h-[14px]" />
                            </button>
                            {/* Delete Button */}
                            <button className={`p-2 rounded-md transition-all ${
                              isDark 
                                ? 'text-gray-500 hover:bg-dark-700 hover:text-red-400' 
                                : 'text-gray-400 hover:bg-gray-50 hover:text-red-600'
                            }`} title="Delete">
                                <Trash2 className="w-[14px] h-[14px]" />
                            </button>
                        </div>
                    </div>
                ))}
                
                {/* Add New Profile Card */}
                <button 
                    onClick={onAddProfile}
                    className={`group rounded-xl border-2 border-dashed overflow-hidden transition-all duration-300 flex flex-col items-center justify-center min-h-[280px] cursor-pointer ${
                      isDark 
                        ? 'border-dark-600/60 hover:border-dark-500 hover:bg-dark-800/50' 
                        : 'border-gray-300 hover:border-gray-400 hover:bg-gray-50'
                    }`}
                >
                    {/* Plus Icon Circle */}
                    <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-5 transition-all ${
                      isDark 
                        ? 'bg-dark-700/80 group-hover:bg-dark-600' 
                        : 'bg-gray-200 group-hover:bg-gray-300'
                    }`}>
                        <Plus className={`w-7 h-7 transition-colors ${
                          isDark ? 'text-gray-500 group-hover:text-gray-300' : 'text-gray-500 group-hover:text-gray-700'
                        }`} />
                    </div>
                    {/* Text */}
                    <h4 className={`font-bold text-base mb-1.5 tracking-tight transition-colors ${
                      isDark ? 'text-gray-400 group-hover:text-white' : 'text-gray-600 group-hover:text-gray-900'
                    }`}>
                        Novo Perfil
                    </h4>
                    <p className={`text-sm text-center px-6 ${
                      isDark ? 'text-gray-600' : 'text-gray-500'
                    }`}>
                        Adicione um novo perfil para coleta de dados
                    </p>
                </button>
      </div>
      )}
    </div>
  );
};
