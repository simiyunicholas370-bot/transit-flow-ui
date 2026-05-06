import React from 'react';
import { Bus, Clock, MoreHorizontal, ArrowRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { BusRoute } from '@/types/bus';

interface BusScheduleProps {
  routes: BusRoute[];
  searchQuery: string;
}

const BusSchedule: React.FC<BusScheduleProps> = ({ routes, searchQuery }) => {
  const filteredRoutes = routes.filter(r => 
    r.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    r.number.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <Card className="border-none shadow-none bg-transparent">
      <ScrollArea className="h-[500px] pr-4">
        <div className="space-y-4">
          {filteredRoutes.length > 0 ? (
            filteredRoutes.map((route) => (
              <div 
                key={route.id} 
                className="group flex flex-col md:flex-row md:items-center justify-between p-4 bg-card rounded-xl border shadow-sm hover:border-primary/50 transition-all cursor-pointer"
              >
                <div className="flex items-center gap-4 mb-3 md:mb-0">
                  <div className="bg-primary/10 text-primary font-bold rounded-lg w-14 h-14 flex flex-col items-center justify-center shrink-0 border border-primary/20">
                    <span className="text-lg leading-none">{route.number}</span>
                    <Bus className="w-3.5 h-3.5 mt-1 opacity-60" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold leading-none mb-1">{route.name}</h3>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span>Every 15 mins</span>
                      <span className="w-1 h-1 bg-muted-foreground/30 rounded-full"></span>
                      <span className="flex items-center gap-1">
                        Next stop: <span className="text-foreground font-medium">{route.nextStop}</span>
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between md:justify-end gap-6 border-t md:border-none pt-3 md:pt-0">
                  <div className="flex flex-col items-end">
                    <div className="flex items-center gap-2 mb-1">
                      <Clock className="w-3.5 h-3.5 text-muted-foreground" />
                      <span className="text-sm font-semibold">Arriving in</span>
                    </div>
                    <span className="text-2xl font-black text-primary">{route.eta} min</span>
                  </div>
                  <Badge 
                    variant={route.status === 'delayed' ? 'destructive' : 'secondary'}
                    className="h-7 px-3 capitalize"
                  >
                    {route.status}
                  </Badge>
                  <Button variant="ghost" size="icon" className="hidden md:flex opacity-0 group-hover:opacity-100 transition-opacity">
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))
          ) : (
            <div className="py-20 text-center">
              <Bus className="w-12 h-12 mx-auto mb-4 text-muted-foreground opacity-20" />
              <p className="text-muted-foreground">No routes found matching "{searchQuery}"</p>
            </div>
          )}
        </div>
      </ScrollArea>
    </Card>
  );
};

import { Button } from '@/components/ui/button';

export default BusSchedule;