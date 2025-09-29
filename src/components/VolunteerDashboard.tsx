import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Switch } from './ui/switch';
import { 
  MapPin, 
  Navigation, 
  Clock, 
  CheckCircle, 
  AlertTriangle,
  Phone,
  User,
  Bell,
  Map,
  ClipboardList,
  Menu,
  Battery,
  Wifi,
  UserCheck,
  Car,
  Truck
} from 'lucide-react';

interface VolunteerDashboardProps {
  onLogout: () => void;
}

export function VolunteerDashboard({ onLogout }: VolunteerDashboardProps) {
  const [isAvailable, setIsAvailable] = useState(true);
  const [activeTab, setActiveTab] = useState('map');

  const sosRequests = [
    {
      id: 1,
      name: 'Mrs. Sarah Johnson',
      age: 67,
      disability: 'Wheelchair User',
      medical: 'Diabetes, High Blood Pressure',
      priority: 'critical',
      distance: '0.3 mi',
      address: 'Apt 301, 123 Oak Street, Springfield, IL 62701',
      time: '2 minutes ago',
      lat: 39.7817,
      lng: -89.6501,
      id_number: '****-****-1234'
    },
    {
      id: 2,
      name: 'Mr. Robert Wilson',
      age: 82,
      disability: 'Vision Impaired',
      medical: 'Heart Condition',
      priority: 'high',
      distance: '0.8 mi',
      address: '456 Elm Avenue, Springfield, IL 62702',
      time: '8 minutes ago',
      lat: 39.7962,
      lng: -89.6442,
      id_number: '****-****-5678'
    },
    {
      id: 3,
      name: 'Ms. Maria Garcia',
      age: 45,
      disability: 'Hearing Impaired',
      medical: 'Anxiety Disorder',
      priority: 'medium',
      distance: '1.2 mi',
      address: '789 Pine Street, Springfield, IL 62703',
      time: '15 minutes ago',
      lat: 39.8014,
      lng: -89.6548,
      id_number: '****-****-9012'
    }
  ];

  const myTasks = [
    {
      id: 1,
      title: 'Water Delivery - Zone A',
      description: 'Deliver 20 water bottles to evacuation center',
      priority: 'high',
      status: 'assigned',
      estimatedTime: '45 minutes',
      address: 'Community Center, 555 Main Street, Springfield'
    },
    {
      id: 2,
      title: 'Medical Supply Transport',
      description: 'Transport insulin and blood pressure medications',
      priority: 'critical',
      status: 'in-progress',
      estimatedTime: '20 minutes',
      address: 'Springfield General Hospital, 777 Health Drive'
    }
  ];

  const alerts = [
    {
      id: 1,
      title: 'Flash Flood Warning - Downtown Area',
      message: 'Avoid Main Street route. Water levels rising rapidly in downtown area.',
      time: '10 minutes ago',
      severity: 'high'
    },
    {
      id: 2,
      title: 'Evacuation Route Update',
      message: 'New temporary shelter opened at Springfield High School gymnasium.',
      time: '30 minutes ago',
      severity: 'medium'
    }
  ];

  const TabNavigation = () => (
    <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-r from-green-500 to-emerald-500 shadow-lg">
      <div className="flex justify-around py-2">
        <Button
          variant={activeTab === 'map' ? 'secondary' : 'ghost'}
          className="flex flex-col items-center h-16 w-16 p-2 text-white hover:bg-white/20"
          onClick={() => setActiveTab('map')}
        >
          <Map className="h-6 w-6 mb-1" />
          <span className="text-xs">Map</span>
        </Button>
        <Button
          variant={activeTab === 'tasks' ? 'secondary' : 'ghost'}
          className="flex flex-col items-center h-16 w-16 p-2 text-white hover:bg-white/20"
          onClick={() => setActiveTab('tasks')}
        >
          <ClipboardList className="h-6 w-6 mb-1" />
          <span className="text-xs">Tasks</span>
        </Button>
        <Button
          variant={activeTab === 'alerts' ? 'secondary' : 'ghost'}
          className="flex flex-col items-center h-16 w-16 p-2 text-white hover:bg-white/20"
          onClick={() => setActiveTab('alerts')}
        >
          <Bell className="h-6 w-6 mb-1" />
          <span className="text-xs">Alerts</span>
        </Button>
        <Button
          variant={activeTab === 'profile' ? 'secondary' : 'ghost'}
          className="flex flex-col items-center h-16 w-16 p-2 text-white hover:bg-white/20"
          onClick={() => setActiveTab('profile')}
        >
          <User className="h-6 w-6 mb-1" />
          <span className="text-xs">Profile</span>
        </Button>
      </div>
    </div>
  );

  if (activeTab === 'map') {
    return (
      <div className="min-h-screen bg-background pb-20">
        {/* Header */}
        <div className="bg-accent text-accent-foreground p-4 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl">Hello, Volunteer Alex</h1>
              <p className="text-accent-foreground/80 text-sm">Ready to help • 3 people nearby need assistance</p>
            </div>
            <div className="flex items-center space-x-2">
              <div className="flex items-center space-x-1">
                <Battery className="h-4 w-4" />
                <span className="text-sm">85%</span>
              </div>
              <div className="flex items-center space-x-1">
                <Wifi className="h-4 w-4" />
                <span className="text-sm">4G</span>
              </div>
              <Button variant="ghost" size="sm" onClick={onLogout} className="text-accent-foreground hover:bg-white/20">
                <Menu className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>

        <div className="p-4 space-y-4">
          {/* Availability Status */}
          <Card className="border-2 border-green-200 shadow-xl bg-gradient-to-r from-green-50 to-emerald-50">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-6 h-6 rounded-full ${isAvailable ? 'bg-green-500' : 'bg-gray-400'} shadow-lg`} />
                  <div>
                    <h3 className="text-accent">Volunteer Status</h3>
                    <p className="text-sm text-muted-foreground">Available for emergency response</p>
                  </div>
                </div>
                <Switch
                  checked={isAvailable}
                  onCheckedChange={setIsAvailable}
                />
              </div>
              <p className="mt-3 text-sm font-medium">
                {isAvailable ? "✅ Available for New Requests" : "⏸️ Unavailable"}
              </p>
            </CardContent>
          </Card>

          {/* SOS Requests */}
          <Card>
            <CardHeader>
              <CardTitle className="text-accent">🚨 Emergency SOS Requests</CardTitle>
              <p className="text-sm text-muted-foreground">People who need immediate assistance</p>
            </CardHeader>
            <CardContent className="space-y-4">
              {sosRequests.map((request) => (
                <Card key={request.id} className={`border-l-4 ${
                  request.priority === 'critical' ? 'border-l-red-500 bg-red-50' : 
                  request.priority === 'high' ? 'border-l-orange-500 bg-orange-50' : 
                  'border-l-yellow-500 bg-yellow-50'
                }`}>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <h4 className="font-medium">{request.name}</h4>
                          <Badge variant={request.priority === 'critical' ? 'destructive' : 'secondary'}>
                            {request.priority.toUpperCase()}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">Age: {request.age} • {request.disability}</p>
                        <p className="text-sm text-muted-foreground">Medical: {request.medical}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-accent">{request.distance}</p>
                        <p className="text-xs text-muted-foreground">{request.time}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2 mb-3">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      <p className="text-sm text-muted-foreground">{request.address}</p>
                    </div>
                    
                    <div className="flex space-x-2">
                      <Button size="sm" className="bg-accent hover:bg-accent/90">
                        <Navigation className="h-4 w-4 mr-1" />
                        Accept & Navigate
                      </Button>
                      <Button variant="outline" size="sm">
                        <Phone className="h-4 w-4 mr-1" />
                        Call
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </CardContent>
          </Card>
        </div>

        <TabNavigation />
      </div>
    );
  }

  if (activeTab === 'tasks') {
    return (
      <div className="min-h-screen bg-background pb-20">
        {/* Header */}
        <div className="bg-primary text-primary-foreground p-4">
          <h1 className="text-xl">My Tasks</h1>
          <p className="text-primary-foreground/80 text-sm">Current assignments and responsibilities</p>
        </div>

        <div className="p-4 space-y-4">
          {myTasks.map((task) => (
            <Card key={task.id} className={`border-l-4 ${
              task.priority === 'critical' ? 'border-l-red-500' : 'border-l-orange-500'
            }`}>
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h4 className="font-medium">{task.title}</h4>
                      <Badge variant={task.status === 'in-progress' ? 'default' : 'secondary'}>
                        {task.status.replace('-', ' ').toUpperCase()}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{task.description}</p>
                    <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <Clock className="h-3 w-3" />
                        <span>ETA: {task.estimatedTime}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <MapPin className="h-3 w-3" />
                        <span>{task.address}</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="flex space-x-2">
                  {task.status === 'assigned' ? (
                    <Button size="sm" className="bg-accent hover:bg-accent/90">
                      <Car className="h-4 w-4 mr-1" />
                      Start Task
                    </Button>
                  ) : (
                    <Button size="sm" variant="outline">
                      <CheckCircle className="h-4 w-4 mr-1" />
                      Mark Complete
                    </Button>
                  )}
                  <Button variant="outline" size="sm">
                    <Navigation className="h-4 w-4 mr-1" />
                    Navigate
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <TabNavigation />
      </div>
    );
  }

  if (activeTab === 'alerts') {
    return (
      <div className="min-h-screen bg-background pb-20">
        {/* Header */}
        <div className="bg-primary text-primary-foreground p-4">
          <h1 className="text-xl">Disaster Alerts</h1>
          <p className="text-primary-foreground/80 text-sm">Important updates for volunteers</p>
        </div>

        <div className="p-4 space-y-4">
          {alerts.map((alert) => (
            <Card key={alert.id} className={`border-l-4 ${
              alert.severity === 'high' ? 'border-l-red-500' : 'border-l-yellow-500'
            }`}>
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h4 className="font-medium mb-2">{alert.title}</h4>
                    <p className="text-sm text-muted-foreground mb-3">{alert.message}</p>
                    <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      <span>{alert.time}</span>
                    </div>
                  </div>
                  <Badge variant={alert.severity === 'high' ? 'destructive' : 'secondary'}>
                    {alert.severity.toUpperCase()}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <TabNavigation />
      </div>
    );
  }

  if (activeTab === 'profile') {
    return (
      <div className="min-h-screen bg-background pb-20">
        {/* Header */}
        <div className="bg-primary text-primary-foreground p-4">
          <h1 className="text-xl">Volunteer Profile</h1>
          <p className="text-primary-foreground/80 text-sm">Your volunteer information and statistics</p>
        </div>

        <div className="p-4 space-y-6">
          {/* Profile Info */}
          <Card>
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm">Full Name</label>
                <p className="text-lg">Alex Thompson</p>
              </div>
              <div>
                <label className="text-sm">Email</label>
                <p>alex.thompson@email.com</p>
              </div>
              <div>
                <label className="text-sm">Phone</label>
                <p>+1 (555) 987-6543</p>
              </div>
              <div>
                <label className="text-sm">Organization</label>
                <p>Springfield Community Response Team</p>
              </div>
            </CardContent>
          </Card>

          {/* Volunteer Stats */}
          <Card>
            <CardHeader>
              <CardTitle>Volunteer Statistics</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-accent">127</p>
                <p className="text-sm text-muted-foreground">People Helped</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-accent">89</p>
                <p className="text-sm text-muted-foreground">Hours Served</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-accent">4.9</p>
                <p className="text-sm text-muted-foreground">Rating</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-accent">23</p>
                <p className="text-sm text-muted-foreground">Emergencies</p>
              </div>
            </CardContent>
          </Card>

          <Button className="w-full h-12 bg-accent hover:bg-accent/90">
            Update Profile
          </Button>
        </div>

        <TabNavigation />
      </div>
    );
  }

  return null;
}