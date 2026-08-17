import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend, Cell, PieChart, Pie } from 'recharts';
import { Award, TrendingUp, Users, DollarSign, Building2, PieChart as PieIcon } from 'lucide-react';

export const AnalyticsView: React.FC = () => {
  const branchData = [
    { branch: 'CS', total: 120, placed: 112, percentage: 93.3 },
    { branch: 'IT', total: 100, placed: 91, percentage: 91.0 },
    { branch: 'ECE', total: 110, placed: 86, percentage: 78.1 },
    { branch: 'MECH', total: 85, placed: 62, percentage: 72.9 },
    { branch: 'CIVIL', total: 65, placed: 43, percentage: 66.1 },
  ];

  const ctcDistribution = [
    { range: '30+ LPA', count: 28, color: '#bef264' },
    { range: '20-30 LPA', count: 54, color: '#65a30d' },
    { range: '12-20 LPA', count: 112, color: '#10b981' },
    { range: '6-12 LPA', count: 145, color: '#60a5fa' },
    { range: '< 6 LPA', count: 55, color: '#71717a' },
  ];

  const topRecruiters = [
    { company: 'Google', offers: 12, maxCtc: 44.5, logo: 'https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=100' },
    { company: 'Microsoft', offers: 18, maxCtc: 42.0, logo: 'https://images.unsplash.com/photo-1642132652075-2b87222c1dd9?w=100' },
    { company: 'Amazon', offers: 24, maxCtc: 38.0, logo: 'https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?w=100' },
    { company: 'Deloitte', offers: 35, maxCtc: 11.5, logo: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=100' },
  ];

  return (
    <div className="space-y-6">
      {/* Analytics Banner */}
      <div className="bg-[#18181b] border border-[#27272a] p-6 rounded-2xl shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <TrendingUp className="w-5 h-5 text-[#bef264]" />
            <h1 className="text-xl font-bold text-[#fafafa]">Placement Analytics & Institutional Metrics</h1>
          </div>
          <p className="text-xs text-[#a1a1aa] font-mono mt-1">Real-time aggregate reporting powered by MySQL native queries & Spring Data JPA</p>
        </div>

        <div className="text-xs text-[#a1a1aa] font-mono bg-[#09090b] px-3 py-1.5 rounded-lg border border-[#27272a] self-start md:self-auto">
          Academic Session 2025-2026
        </div>
      </div>

      {/* Metric Bento Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[#18181b] p-5 rounded-2xl border border-[#27272a] shadow-lg">
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-[#71717a] font-mono uppercase font-bold tracking-wider">Overall Placement Rate</span>
            <div className="p-2 bg-[#3f6212]/20 rounded-xl text-[#bef264] border border-[#3f6212]/50">
              <Award className="w-4 h-4" />
            </div>
          </div>
          <p className="text-3xl font-extrabold text-[#bef264] font-mono mt-2">82.08%</p>
          <p className="text-[11px] text-[#a1a1aa] font-mono mt-1">394 placed out of 480 students</p>
        </div>

        <div className="bg-[#18181b] p-5 rounded-2xl border border-[#27272a] shadow-lg">
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-[#71717a] font-mono uppercase font-bold tracking-wider">Highest CTC Package</span>
            <div className="p-2 bg-[#10b981]/10 rounded-xl text-[#10b981] border border-[#10b981]/30">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <p className="text-3xl font-extrabold text-[#10b981] font-mono mt-2">44.5 LPA</p>
          <p className="text-[11px] text-[#a1a1aa] font-mono mt-1">Offered by Google India</p>
        </div>

        <div className="bg-[#18181b] p-5 rounded-2xl border border-[#27272a] shadow-lg">
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-[#71717a] font-mono uppercase font-bold tracking-wider">Average CTC Package</span>
            <div className="p-2 bg-[#60a5fa]/10 rounded-xl text-[#60a5fa] border border-[#60a5fa]/30">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <p className="text-3xl font-extrabold text-[#60a5fa] font-mono mt-2">12.8 LPA</p>
          <p className="text-[11px] text-[#a1a1aa] font-mono mt-1">+14.2% increase vs last year</p>
        </div>

        <div className="bg-[#18181b] p-5 rounded-2xl border border-[#27272a] shadow-lg">
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-[#71717a] font-mono uppercase font-bold tracking-wider">Active Corporate Drives</span>
            <div className="p-2 bg-amber-950/40 rounded-xl text-amber-400 border border-amber-500/30">
              <Building2 className="w-4 h-4" />
            </div>
          </div>
          <p className="text-3xl font-extrabold text-amber-400 font-mono mt-2">18 Drives</p>
          <p className="text-[11px] text-[#a1a1aa] font-mono mt-1">Ongoing shortlisting & interviews</p>
        </div>
      </div>

      {/* Visual Charts Bento Module */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Branch-wise Bar Chart */}
        <div className="lg:col-span-2 bg-[#18181b] p-6 rounded-2xl border border-[#27272a] shadow-xl space-y-4">
          <h2 className="text-base font-bold text-[#fafafa] flex items-center space-x-2 border-b border-[#27272a] pb-3">
            <Users className="w-4 h-4 text-[#bef264]" />
            <span>Branch-wise Placement Performance (%)</span>
          </h2>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={branchData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                <XAxis dataKey="branch" stroke="#a1a1aa" tick={{ fontSize: 11, fill: '#a1a1aa' }} />
                <YAxis stroke="#a1a1aa" tick={{ fontSize: 11, fill: '#a1a1aa' }} domain={[0, 100]} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#09090b', borderColor: '#27272a', borderRadius: '12px', fontSize: '12px', color: '#fafafa' }}
                  formatter={(val: any) => [`${val}%`, 'Placement Rate']}
                />
                <Bar dataKey="percentage" fill="#65a30d" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* CTC Distribution Pie Chart */}
        <div className="bg-[#18181b] p-6 rounded-2xl border border-[#27272a] shadow-xl space-y-4">
          <h2 className="text-base font-bold text-[#fafafa] flex items-center space-x-2 border-b border-[#27272a] pb-3">
            <PieIcon className="w-4 h-4 text-[#bef264]" />
            <span>CTC Package Distribution</span>
          </h2>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={ctcDistribution} dataKey="count" nameKey="range" cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={4}>
                  {ctcDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#09090b', borderColor: '#27272a', borderRadius: '12px', fontSize: '12px', color: '#fafafa' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-1.5 text-xs font-mono">
            {ctcDistribution.map((item) => (
              <div key={item.range} className="flex items-center justify-between text-[#a1a1aa]">
                <div className="flex items-center space-x-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                  <span>{item.range}</span>
                </div>
                <span className="text-[#fafafa]">{item.count} offers</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Recruiting Companies Leaderboard */}
      <div className="bg-[#18181b] rounded-2xl border border-[#27272a] p-6 shadow-xl space-y-4">
        <h2 className="text-base font-bold text-[#fafafa] flex items-center space-x-2 border-b border-[#27272a] pb-3">
          <Building2 className="w-4 h-4 text-[#bef264]" />
          <span>Top Recruiting Corporate Partners</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {topRecruiters.map((rec) => (
            <div key={rec.company} className="bg-[#09090b] p-4 rounded-xl border border-[#27272a] flex items-center space-x-3">
              <img src={rec.logo} alt={rec.company} className="w-10 h-10 rounded-xl object-cover border border-[#27272a]" />
              <div>
                <h3 className="font-bold text-[#fafafa] text-sm">{rec.company}</h3>
                <p className="text-xs text-[#bef264] font-semibold font-mono">{rec.offers} Offers Extended</p>
                <p className="text-[10px] text-[#71717a] font-mono">Max: {rec.maxCtc} LPA</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
