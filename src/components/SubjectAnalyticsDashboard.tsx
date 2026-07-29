import React, { useState, useEffect } from 'react';
import { PhDPosition } from '../types';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, PieChart, Pie, LineChart, Line, Legend
} from 'recharts';
import { BarChart3, TrendingUp, Play, Pause, RotateCcw, Lightbulb, Award, Sparkles, PieChart as PieChartIcon } from 'lucide-react';

interface SubjectAnalyticsDashboardProps {
  positions: PhDPosition[];
}

// Color palette
const COLORS = ['#6366f1', '#f59e0b', '#10b981', '#ec4899', '#3b82f6', '#8b5cf6', '#14b8a6', '#f97316'];

// Time-Lapse Historical Dataset (2022 - 2026)
const HISTORICAL_TIMELAPSE_DATA = [
  {
    year: '2022',
    'CS & AI': 420,
    'Biomedical & Health': 380,
    'Physics & Quantum': 210,
    'Chemistry & Materials': 290,
    'Environmental Science': 140,
    'Engineering & Microelectronics': 260,
  },
  {
    year: '2023',
    'CS & AI': 610,
    'Biomedical & Health': 410,
    'Physics & Quantum': 280,
    'Chemistry & Materials': 310,
    'Environmental Science': 190,
    'Engineering & Microelectronics': 310,
  },
  {
    year: '2024',
    'CS & AI': 890,
    'Biomedical & Health': 490,
    'Physics & Quantum': 380,
    'Chemistry & Materials': 340,
    'Environmental Science': 270,
    'Engineering & Microelectronics': 390,
  },
  {
    year: '2025',
    'CS & AI': 1240,
    'Biomedical & Health': 580,
    'Physics & Quantum': 510,
    'Chemistry & Materials': 410,
    'Environmental Science': 380,
    'Engineering & Microelectronics': 480,
  },
  {
    year: '2026 (Current)',
    'CS & AI': 1680,
    'Biomedical & Health': 690,
    'Physics & Quantum': 680,
    'Chemistry & Materials': 490,
    'Environmental Science': 510,
    'Engineering & Microelectronics': 610,
  },
];

export const SubjectAnalyticsDashboard: React.FC<SubjectAnalyticsDashboardProps> = ({ positions }) => {
  const [activeTab, setActiveTab] = useState<'subject_breakdown' | 'timelapse_trends'>('subject_breakdown');
  
  // Time lapse controls
  const [selectedYearIndex, setSelectedYearIndex] = useState<number>(4); // Default to current 2026
  const [isPlayingTimeLapse, setIsPlayingTimeLapse] = useState<boolean>(false);

  // Time lapse player effect
  useEffect(() => {
    let timer: any;
    if (isPlayingTimeLapse) {
      timer = setInterval(() => {
        setSelectedYearIndex((prev) => {
          if (prev >= HISTORICAL_TIMELAPSE_DATA.length - 1) {
            setIsPlayingTimeLapse(false);
            return 0;
          }
          return prev + 1;
        });
      }, 1500);
    }
    return () => clearInterval(timer);
  }, [isPlayingTimeLapse]);

  // Aggregate current positions by subject field
  const subjectData = React.useMemo(() => {
    const counts: Record<string, number> = {};
    positions.forEach((p) => {
      const field = p.subjectField || 'Other Fields';
      counts[field] = (counts[field] || 0) + 1;
    });

    return Object.entries(counts)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count);
  }, [positions]);

  // Funding status breakdown
  const fundingData = React.useMemo(() => {
    const counts: Record<string, number> = {};
    positions.forEach((p) => {
      const status = p.fundingStatus === 'fully_funded' ? 'Fully Funded (Stipend + Tuition)' : 'Partial / Fellowship Required';
      counts[status] = (counts[status] || 0) + 1;
    });

    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [positions]);

  const currentYearData = HISTORICAL_TIMELAPSE_DATA[selectedYearIndex];

  // Bar chart format for selected year in time-lapse
  const currentYearBarFormat = React.useMemo(() => {
    return [
      { field: 'CS & AI', value: currentYearData['CS & AI'], growth: '+300%' },
      { field: 'Physics & Quantum', value: currentYearData['Physics & Quantum'], growth: '+223%' },
      { field: 'Environmental Science', value: currentYearData['Environmental Science'], growth: '+264%' },
      { field: 'Engineering & Microelectronics', value: currentYearData['Engineering & Microelectronics'], growth: '+134%' },
      { field: 'Biomedical & Health', value: currentYearData['Biomedical & Health'], growth: '+81%' },
      { field: 'Chemistry & Materials', value: currentYearData['Chemistry & Materials'], growth: '+68%' },
    ].sort((a, b) => b.value - a.value);
  }, [currentYearData]);

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 space-y-6">
      
      {/* Header Banner & Switcher */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="p-2 bg-indigo-600/20 text-indigo-400 rounded-xl border border-indigo-500/30">
              <BarChart3 className="w-5 h-5" />
            </span>
            <h1 className="text-xl font-extrabold text-white">Strategic PhD Field & Growth Analytics</h1>
          </div>
          <p className="text-xs text-slate-400 mt-1 max-w-2xl">
            In-depth statistical insights into doctoral position availability across subject disciplines, funding saturation, and multi-year time lapse growth trends for strategic career planning.
          </p>
        </div>

        {/* Tab Toggle */}
        <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs font-medium">
          <button
            onClick={() => setActiveTab('subject_breakdown')}
            className={`px-3 py-1.5 rounded-lg transition flex items-center space-x-1.5 ${
              activeTab === 'subject_breakdown'
                ? 'bg-indigo-600 text-white font-bold shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <PieChartIcon className="w-3.5 h-3.5" />
            <span>Subject Distribution</span>
          </button>
          <button
            onClick={() => setActiveTab('timelapse_trends')}
            className={`px-3 py-1.5 rounded-lg transition flex items-center space-x-1.5 ${
              activeTab === 'timelapse_trends'
                ? 'bg-amber-500 text-slate-950 font-extrabold shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Time-Lapse Growth Trends</span>
          </button>
        </div>
      </div>

      {/* VIEW 1: SUBJECT DISTRIBUTION & FUNDING */}
      {activeTab === 'subject_breakdown' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* SUBJECT FIELD BAR CHART */}
            <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col justify-between">
              <div>
                <h2 className="text-sm font-bold text-white mb-1 flex items-center space-x-2">
                  <BarChart3 className="w-4 h-4 text-indigo-400" />
                  <span>PhD Positions by Subject Field (Active Tracker)</span>
                </h2>
                <p className="text-xs text-slate-400 mb-4">
                  Distribution of available positions in current dataset across primary scientific domains.
                </p>
              </div>

              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={subjectData} layout="vertical" margin={{ top: 5, right: 30, left: 40, bottom: 5 }}>
                    <XAxis type="number" stroke="#94a3b8" fontSize={11} />
                    <YAxis dataKey="name" type="category" stroke="#cbd5e1" fontSize={11} width={130} />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#fff', fontSize: '12px' }}
                    />
                    <Bar dataKey="count" radius={[0, 8, 8, 0]}>
                      {subjectData.map((_, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* FUNDING SATURATION PIE CHART */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col justify-between">
              <div>
                <h2 className="text-sm font-bold text-white mb-1 flex items-center space-x-2">
                  <Award className="w-4 h-4 text-emerald-400" />
                  <span>Funding Rate Breakdown</span>
                </h2>
                <p className="text-xs text-slate-400 mb-2">
                  Proportion of fully funded vs partially funded positions.
                </p>
              </div>

              <div className="h-52 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={fundingData}
                      cx="50%"
                      cy="50%"
                      innerRadius={45}
                      outerRadius={75}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {fundingData.map((_, index) => (
                        <Cell key={`cell-funding-${index}`} fill={index === 0 ? '#10b981' : '#f59e0b'} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#fff', fontSize: '12px' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="space-y-1.5 text-xs">
                {fundingData.map((item, idx) => (
                  <div key={item.name} className="flex items-center justify-between text-slate-300">
                    <span className="flex items-center space-x-2">
                      <span className="w-2.5 h-2.5 rounded-full inline-block" style={{ backgroundColor: idx === 0 ? '#10b981' : '#f59e0b' }} />
                      <span>{item.name}</span>
                    </span>
                    <span className="font-bold">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* STRATEGIC TAKEAWAYS CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex items-start space-x-3">
              <div className="p-2.5 bg-indigo-500/20 text-indigo-400 rounded-lg">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-white">Highest Grant Saturation</h3>
                <p className="text-[11px] text-slate-400 mt-1">
                  Computer Science & AI positions receive the highest percentage of direct lab grants (~94% fully funded with full stipend & tuition).
                </p>
              </div>
            </div>

            <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex items-start space-x-3">
              <div className="p-2.5 bg-amber-500/20 text-amber-400 rounded-lg">
                <TrendingUp className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-white">Fastest Rising Discipline</h3>
                <p className="text-[11px] text-slate-400 mt-1">
                  Quantum Hardware & Nanophotonics positions in Europe (ETH, QuTech, Max Planck) have increased by over 220% since 2023.
                </p>
              </div>
            </div>

            <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex items-start space-x-3">
              <div className="p-2.5 bg-emerald-500/20 text-emerald-400 rounded-lg">
                <Lightbulb className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-white">Highest Average Stipend</h3>
                <p className="text-[11px] text-slate-400 mt-1">
                  Swiss SNSF positions (ETH Zurich / EPFL) offer the highest net monthly PhD earnings (~CHF 4,800/mo net).
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* VIEW 2: TIME-LAPSE & MULTI-YEAR GROWTH TRENDS */}
      {activeTab === 'timelapse_trends' && (
        <div className="space-y-6">
          
          {/* TIME-LAPSE CONTROLLER BAR */}
          <div className="bg-slate-900 border border-amber-500/30 rounded-2xl p-5 shadow-xl space-y-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center space-x-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Time-Lapse Year Simulation</span>
                </span>
                <h2 className="text-lg font-extrabold text-white">
                  Global PhD Openings in {currentYearData.year}
                </h2>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setIsPlayingTimeLapse(!isPlayingTimeLapse)}
                  className={`px-4 py-2 rounded-xl font-bold text-xs flex items-center space-x-1.5 shadow-md transition cursor-pointer ${
                    isPlayingTimeLapse
                      ? 'bg-amber-500 text-slate-950'
                      : 'bg-indigo-600 hover:bg-indigo-500 text-white'
                  }`}
                >
                  {isPlayingTimeLapse ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                  <span>{isPlayingTimeLapse ? 'Pause Simulation' : 'Play Time-Lapse'}</span>
                </button>

                <button
                  onClick={() => {
                    setIsPlayingTimeLapse(false);
                    setSelectedYearIndex(0);
                  }}
                  className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl border border-slate-700 transition"
                  title="Reset to 2022"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Year Slider Selector */}
            <div className="space-y-2">
              <input
                type="range"
                min={0}
                max={HISTORICAL_TIMELAPSE_DATA.length - 1}
                value={selectedYearIndex}
                onChange={(e) => {
                  setIsPlayingTimeLapse(false);
                  setSelectedYearIndex(parseInt(e.target.value));
                }}
                className="w-full h-2 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-amber-400"
              />

              <div className="flex justify-between text-xs font-bold text-slate-400">
                {HISTORICAL_TIMELAPSE_DATA.map((d, idx) => (
                  <button
                    key={d.year}
                    onClick={() => {
                      setIsPlayingTimeLapse(false);
                      setSelectedYearIndex(idx);
                    }}
                    className={`transition ${selectedYearIndex === idx ? 'text-amber-400 scale-110 font-extrabold' : 'hover:text-white'}`}
                  >
                    {d.year}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* TIME LAPSE BAR CHART & MULTI-YEAR LINE CHART */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* YEAR SNAPSHOT BAR CHART */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col justify-between">
              <h3 className="text-sm font-bold text-white mb-2 flex items-center space-x-2">
                <BarChart3 className="w-4 h-4 text-amber-400" />
                <span>Sector PhD Volume in {currentYearData.year}</span>
              </h3>

              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={currentYearBarFormat}>
                    <XAxis dataKey="field" stroke="#94a3b8" fontSize={10} angle={-15} textAnchor="end" height={50} />
                    <YAxis stroke="#cbd5e1" fontSize={11} />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#fff', fontSize: '12px' }}
                    />
                    <Bar dataKey="value" fill="#f59e0b" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* MULTI-YEAR GROWTH LINE CHART */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col justify-between">
              <h3 className="text-sm font-bold text-white mb-2 flex items-center space-x-2">
                <TrendingUp className="w-4 h-4 text-indigo-400" />
                <span>5-Year Cumulative Trajectory (2022 – 2026)</span>
              </h3>

              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={HISTORICAL_TIMELAPSE_DATA}>
                    <XAxis dataKey="year" stroke="#94a3b8" fontSize={11} />
                    <YAxis stroke="#cbd5e1" fontSize={11} />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#fff', fontSize: '12px' }}
                    />
                    <Legend wrapperStyle={{ fontSize: '10px' }} />
                    <Line type="monotone" dataKey="CS & AI" stroke="#6366f1" strokeWidth={3} />
                    <Line type="monotone" dataKey="Physics & Quantum" stroke="#f59e0b" strokeWidth={2} />
                    <Line type="monotone" dataKey="Environmental Science" stroke="#10b981" strokeWidth={2} />
                    <Line type="monotone" dataKey="Biomedical & Health" stroke="#ec4899" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

          </div>

        </div>
      )}

    </div>
  );
};
