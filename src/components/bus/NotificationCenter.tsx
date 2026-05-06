import React from 'react';
import { Bell, Info, AlertTriangle, CheckCircle, Clock, X } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Notification } from '@/types/bus';

const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: '1',
    title: 'Service Delay: Route 205',
    message: 'Route 205 is experiencing 15-minute delays due to roadwork on Main Street.',
    time: '5 mins ago',
    type: 'warning'
  },
  {
    id: '2',
    title: 'System Update Completed',
    message: 'The SwiftTransit app has been updated with new real-time features.',
    time: '2 hours ago',
    type: 'info'
  },
  {
    id: '3',
    title: 'Severe Weather Warning',
    message: 'Expected heavy snow may affect evening schedules. Please plan accordingly.',
    time: '4 hours ago',
    type: 'alert'
  },
  {
    id: '4',
    title: 'Route S1 Schedule Change',
    message: 'Starting Monday, Route S1 will have an additional stop at the New Hospital.',
    time: '1 day ago',
    type: 'info'
  }
];

const NotificationCenter: React.FC = () => {
  return (
    <Card className="border shadow-sm">
      <CardContent className="p-0">
        <div className="p-4 border-b flex items-center justify-between">
          <h3 className="font-bold flex items-center gap-2">
            <Bell className="w-5 h-5 text-primary" />
            Service Alerts & Notifications
          </h3>
          <Button variant="ghost" size="sm" className="text-xs">Mark all as read</Button>
        </div>
        
        <ScrollArea className="h-[450px]">
          <div className="divide-y">
            {MOCK_NOTIFICATIONS.map((notif) => (
              <div key={notif.id} className="p-4 hover:bg-muted/30 transition-colors flex gap-4 relative group">
                <div className={`mt-1 p-2 rounded-full shrink-0 ${
                  notif.type === 'alert' ? 'bg-destructive/10 text-destructive' :
                  notif.type === 'warning' ? 'bg-accent/10 text-accent' :
                  'bg-primary/10 text-primary'
                }`}>
                  {notif.type === 'alert' ? <AlertTriangle className="w-5 h-5" /> :
                   notif.type === 'warning' ? <Clock className="w-5 h-5" /> :
                   <Info className="w-5 h-5" />}
                </div>
                
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="font-bold text-sm">{notif.title}</h4>
                    <span className="text-[10px] font-medium text-muted-foreground uppercase">{notif.time}</span>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {notif.message}
                  </p>
                  <div className="mt-3 flex gap-2">
                    <Button variant="outline" size="sm" className="h-7 text-xs px-3">View Details</Button>
                    {notif.type === 'alert' && (
                      <Button variant="default" size="sm" className="h-7 text-xs px-3">Alternate Routes</Button>
                    )}
                  </div>
                </div>

                <button className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity p-1 text-muted-foreground hover:text-foreground">
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </ScrollArea>

        <div className="p-4 border-t bg-muted/20 text-center">
          <Button variant="link" className="text-sm font-semibold">View Notification History</Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default NotificationCenter;