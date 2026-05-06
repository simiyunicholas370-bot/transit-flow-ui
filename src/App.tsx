import React, { useState, useEffect } from 'react';
import { 
  Bus, 
  Map as MapIcon, 
  Clock, 
  Bell, 
  Search, 
  Navigation, 
  Settings,
  Menu,
  X,
  ChevronRight,
  Wifi,
  Users,
  AlertTriangle
} from 'lucide-react';
import { Toaster, toast } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';

import { Button } from './components/ui/button';
import { Input } from './components/ui/input';
import { Card, CardHeader, CardTitle, CardContent } from './components/ui/card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from './components/ui/tabs';
import { Badge } from './components/ui/badge';
import { ScrollArea } from './components/ui/scroll-area';

import Navbar from './components/layout/Navbar';
import BusMap from './components/bus/BusMap';
import RoutePlanner from './components/bus/RoutePlanner';
import BusSchedule from './components/bus/BusSchedule';
import NotificationCenter from './components/bus/NotificationCenter';
import BusStats from './components/bus/BusStats';

import { BusRoute } from './types/bus';

const MOCK_ROUTES: BusRoute[] = [
  { id: '1', number: '101', name: 'Downtown Express', status: 'on-time', nextStop: 'Central Station', eta: 4, occupancy: 'medium' },
  { id: '2', number: '205', name: 'Airport Shuttle', status: 'delayed', nextStop: 'Terminal 1', eta: 12, occupancy: 'low' },
  { id: '3', number: '44B', name: 'East Side Circular', status: 'on-time', nextStop: 'University Gate', eta: 8, occupancy: 'high' },
  { id: '4', number: 'S1', name: 'Skyline Mall', status: 'early', nextStop: 'Sunset Boulevard', eta: 2, occupancy: 'medium' },
];

function App() {
  const [activeTab, setActiveTab] = useState('map');
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    // Initial welcome notification
    toast.success('Welcome to SwiftTransit', {
      description: 'Your real-time bus companion is ready.',
    });
  }, []);

  return (
    <div className="min-h-screen bg-background font-sans flex flex-col">
      <Toaster position="top-right" richColors />
      
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
      />

      <main className="flex-1 container mx-auto px-4 py-6 md:py-8 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left Sidebar / Quick Actions (Desktop) */}
          <aside className="hidden lg:block lg:col-span-3 space-y-6">
            <RoutePlanner />
            <BusStats />
            <div className="rounded-xl overflow-hidden border bg-card text-card-foreground shadow-sm">
              <img 
                src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/7fb2ee1d-5628-4649-8cbf-32bc8b59c4af/modern-city-bus-4e69a9c2-1778072347144.webp" 
                alt="SwiftTransit Bus" 
                className="w-full h-40 object-cover"
              />
              <div className="p-4">
                <h3 className="font-semibold mb-1">Go Electric</h3>
                <p className="text-sm text-muted-foreground">Our fleet is now 80% electric. Join us in reducing carbon emissions.</p>
              </div>
            </div>
          </aside>

          {/* Main Content Area */}
          <div className="lg:col-span-9 space-y-6">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <div className="flex items-center justify-between mb-4 overflow-x-auto pb-2">
                <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:inline-flex">
                  <TabsTrigger value="map" className="flex items-center gap-2">
                    <MapIcon className="w-4 h-4" />
                    <span className="hidden sm:inline">Live Map</span>
                  </TabsTrigger>
                  <TabsTrigger value="schedules" className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span className="hidden sm:inline">Schedules</span>
                  </TabsTrigger>
                  <TabsTrigger value="trips" className="flex items-center gap-2">
                    <Navigation className="w-4 h-4" />
                    <span className="hidden sm:inline">Planner</span>
                  </TabsTrigger>
                  <TabsTrigger value="alerts" className="flex items-center gap-2">
                    <Bell className="w-4 h-4" />
                    <span className="hidden sm:inline">Alerts</span>
                  </TabsTrigger>
                </TabsList>

                <div className="hidden md:flex items-center gap-2">
                  <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                      type="search"
                      placeholder="Search routes..."
                      className="pl-8 w-64 h-9"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              <TabsContent value="map" className="mt-0 focus-visible:outline-none">
                <BusMap routes={MOCK_ROUTES} />
              </TabsContent>

              <TabsContent value="schedules" className="mt-0 focus-visible:outline-none">
                <BusSchedule routes={MOCK_ROUTES} searchQuery={searchQuery} />
              </TabsContent>

              <TabsContent value="trips" className="mt-0 focus-visible:outline-none lg:hidden">
                <RoutePlanner />
              </TabsContent>
              <TabsContent value="trips" className="mt-0 focus-visible:outline-none hidden lg:block">
                <div className="p-12 text-center border-2 border-dashed rounded-xl bg-muted/30">
                  <Navigation className="w-12 h-12 mx-auto mb-4 text-muted-foreground opacity-50" />
                  <h3 className="text-lg font-medium">Route Planner Active</h3>
                  <p className="text-muted-foreground max-w-sm mx-auto">Use the panel on the left to plan your next journey across the city.</p>
                </div>
              </TabsContent>

              <TabsContent value="alerts" className="mt-0 focus-visible:outline-none">
                <NotificationCenter />
              </TabsContent>
            </Tabs>

            {/* Featured Route / Next Bus (Mobile Friendly) */}
            <section className="mt-8">
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Bus className="w-5 h-5 text-primary" />
                Next Buses Near You
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {MOCK_ROUTES.slice(0, 2).map((route) => (
                  <Card key={route.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex items-center gap-3">
                          <div className="bg-primary text-primary-foreground font-bold rounded-lg w-12 h-12 flex items-center justify-center text-xl">
                            {route.number}
                          </div>
                          <div>
                            <h3 className="font-bold leading-none">{route.name}</h3>
                            <p className="text-sm text-muted-foreground mt-1">To {route.nextStop}</p>
                          </div>
                        </div>
                        <Badge variant={route.status === 'delayed' ? 'destructive' : 'secondary'} className="capitalize">
                          {route.status.replace('-', ' ')}
                        </Badge>
                      </div>
                      <div className="flex justify-between items-end">
                        <div className="flex gap-4">
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Users className="w-3.5 h-3.5" />
                            <span className="capitalize">{route.occupancy}</span>
                          </div>
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Wifi className="w-3.5 h-3.5" />
                            <span>Free Wi-Fi</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className="text-3xl font-black text-primary">{route.eta}</span>
                          <span className="text-sm font-medium ml-1">min</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>
          </div>
        </div>
      </main>

      {/* Accessibility Footer */}
      <footer className="bg-muted/50 border-t py-6 mt-12">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Bus className="w-5 h-5" />
            <span className="font-bold text-foreground">SwiftTransit</span>
            <span>&copy; 2024</span>
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary transition-colors">Accessibility</a>
            <a href="#" className="hover:text-primary transition-colors">Privacy</a>
            <a href="#" className="hover:text-primary transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;