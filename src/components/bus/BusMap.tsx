import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation, Bus as BusIcon, Info } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BusRoute } from '@/types/bus';

interface BusMapProps {
  routes: BusRoute[];
}

const BusMap: React.FC<BusMapProps> = ({ routes }) => {
  const [buses, setBuses] = useState(routes.map(r => ({
    ...r,
    top: Math.random() * 80 + 10,
    left: Math.random() * 80 + 10,
    heading: Math.random() * 360
  })));

  // Simulate movement
  useEffect(() => {
    const interval = setInterval(() => {
      setBuses(prev => prev.map(bus => ({
        ...bus,
        top: Math.max(5, Math.min(95, bus.top + (Math.random() - 0.5) * 2)),
        left: Math.max(5, Math.min(95, bus.left + (Math.random() - 0.5) * 2)),
        heading: bus.heading + (Math.random() - 0.5) * 10
      })));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full aspect-video md:aspect-[21/9] rounded-xl overflow-hidden border bg-muted/20">
      {/* Background Image (Abstract Map) */}
      <img 
        src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/7fb2ee1d-5628-4649-8cbf-32bc8b59c4af/bus-tracking-map-fdae3ec7-1778072346307.webp" 
        alt="Live City Map" 
        className="absolute inset-0 w-full h-full object-cover opacity-80"
      />

      {/* Grid Overlay for realism */}
      <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none"></div>

      {/* Simulated Buses */}
      {buses.map((bus) => (
        <motion.div
          key={bus.id}
          className="absolute z-10 cursor-pointer"
          animate={{ top: `${bus.top}%`, left: `${bus.left}%` }}
          transition={{ duration: 2, ease: "linear" }}
        >
          <div className="group relative">
            <div className="bg-primary text-primary-foreground p-1.5 rounded-full shadow-lg border-2 border-background transform hover:scale-125 transition-transform">
              <BusIcon className="w-4 h-4" />
            </div>
            
            {/* Tooltip */}
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
              <div className="bg-popover text-popover-foreground px-2 py-1 rounded text-[10px] font-bold shadow-md whitespace-nowrap border">
                Route {bus.number}: {bus.eta} min
              </div>
            </div>
          </div>
        </motion.div>
      ))}

      {/* User Location */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
        <div className="relative">
          <div className="absolute inset-0 bg-blue-500/30 rounded-full animate-ping"></div>
          <div className="bg-blue-600 p-2 rounded-full shadow-xl border-4 border-white">
            <Navigation className="w-5 h-5 text-white fill-white" />
          </div>
        </div>
      </div>

      {/* Map Controls */}
      <div className="absolute bottom-4 right-4 flex flex-col gap-2">
        <Button size="icon" variant="secondary" className="rounded-full shadow-md">
          <Info className="w-4 h-4" />
        </Button>
        <Button size="icon" variant="default" className="rounded-full shadow-md shadow-primary/20">
          <Navigation className="w-4 h-4" />
        </Button>
      </div>

      {/* Legend */}
      <div className="absolute top-4 left-4 p-3 bg-background/80 backdrop-blur-sm rounded-lg border shadow-sm text-xs space-y-2 hidden sm:block">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-primary rounded-full"></div>
          <span>Active Buses</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
          <span>Your Location</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-destructive rounded-full"></div>
          <span>Service Alert</span>
        </div>
      </div>
    </div>
  );
};

export default BusMap;