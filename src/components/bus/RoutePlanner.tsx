import React from 'react';
import { MapPin, Search, ArrowRightLeft } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

const RoutePlanner: React.FC = () => {
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    toast.info('Calculating best routes...', {
      description: 'Searching for fastest connections between your points.'
    });
  };

  return (
    <Card className="shadow-sm">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg flex items-center gap-2">
          <MapPin className="w-5 h-5 text-primary" />
          Plan Your Trip
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSearch} className="space-y-4">
          <div className="space-y-2">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Starting Point</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
              <Input placeholder="Current Location" className="pl-9 h-11" />
            </div>
          </div>

          <div className="flex justify-center -my-2 relative z-10">
            <Button size="icon" variant="outline" className="rounded-full h-8 w-8 bg-background shadow-sm">
              <ArrowRightLeft className="w-4 h-4 rotate-90" />
            </Button>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Destination</label>
            <div className="relative">
              <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
              <Input placeholder="Where to?" className="pl-9 h-11" />
            </div>
          </div>

          <Button type="submit" className="w-full h-11 text-base font-semibold">
            Find Routes
          </Button>
        </form>

        <div className="mt-6">
          <h4 className="text-sm font-bold mb-3">Recent Destinations</h4>
          <div className="space-y-2">
            {['Central Station', 'Airport Terminal 1', 'City Library'].map((place) => (
              <button 
                key={place}
                className="w-full flex items-center gap-3 p-2 text-sm text-muted-foreground hover:bg-muted rounded-md transition-colors text-left"
              >
                <div className="bg-muted p-1.5 rounded">
                  <Clock className="w-3.5 h-3.5" />
                </div>
                {place}
              </button>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

// Helper for internal use in the same file if needed
import { Clock } from 'lucide-react';

export default RoutePlanner;