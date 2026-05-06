import React from 'react';
import { TrendingUp, Users, Activity, Map } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const BusStats: React.FC = () => {
  const stats = [
    { label: "Active Buses", value: '42', icon: Activity, color: 'text-green-500', bg: 'bg-green-500/10' },
    { label: "Today's Trips", value: '1.2k', icon: Map, color: 'text-blue-500', bg: 'bg-blue-500/10' },
    { label: "System Load", value: '64%', icon: Users, color: 'text-orange-500', bg: 'bg-orange-500/10' },
  ];

  return (
    <div className="grid grid-cols-1 gap-4">
      {stats.map((stat) => (
        <Card key={stat.label} className="border-none shadow-sm bg-card hover:bg-muted/50 transition-colors">
          <CardContent className="p-4 flex items-center gap-4">
            <div className={`p-2.5 rounded-lg ${stat.bg}`}>
              <stat.icon className={`w-5 h-5 ${stat.color}`} />
            </div>
            <div>
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-tight">{stat.label}</p>
              <h4 className="text-xl font-black">{stat.value}</h4>
            </div>
            <div className="ml-auto flex items-center text-[10px] font-bold text-green-500">
              <TrendingUp className="w-3 h-3 mr-0.5" />
              4%
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default BusStats;