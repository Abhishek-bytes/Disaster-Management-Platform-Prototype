import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  Map,
  Users,
  AlertTriangle,
  CheckCircle,
  Clock,
  Radio,
  Truck,
  Shield,
  BarChart3,
  Send,
  Filter,
  Search,
  Menu,
  Bell,
  Settings,
  LogOut,
  MapPin,
  Phone,
  UserCheck,
  Activity,
  Navigation,
  Heart
} from 'lucide-react';

interface GovernmentDashboardProps {
  onLogout: () => void;
}

export function GovernmentDashboard({ onLogout }: GovernmentDashboardProps) {
  const [activeSection, setActiveSection] = useState('overview');
  const [selectedZone, setSelectedZone] = useState('all');

  const dashboardStats = {
    activeSOS: 12,
    rescuesCompleted: 45,
    volunteersActive: 28,
    criticalCases: 4
  };

  const sosCases = [
    {
      id: 'SOS001',
      name: 'Sarah Johnson',
      age: 67,
      disability: 'Wheelchair User',
      medical: 'Diabetes, High Blood Pressure',
      priority: 'critical',
      time: '2 minutes ago',
      address: '123 Oak Street, Springfield, IL',
      status: 'unassigned',
      lat: 39.7817,
      lng: -89.6501
    },
    {
      id: 'SOS002',
      name: 'Robert Wilson',
      age: 82,
      disability: 'Vision Impaired',
      medical: 'Heart Condition',
      priority: 'high',
      time: '8 minutes ago',
      address: '456 Elm Avenue, Springfield, IL',
      status: 'assigned',
      volunteer: 'Alex Thompson',
      lat: 39.7962,
      lng: -89.6442
    },
    {
      id: 'SOS003',
      name: 'Maria Garcia',
      age: 45,
      disability: 'Hearing Impaired',
      medical: 'Anxiety Disorder',
      priority: 'medium',
      time: '15 minutes ago',
      address: '789 Pine Street, Springfield, IL',
      status: 'in-progress',
      volunteer: 'Jordan Smith',
      lat: 39.8014,
      lng: -89.6548
    }
  ];

  const volunteers = [
    {
      id: 'V001',
      name: 'Alex Thompson',
      status: 'active',
      location: 'Downtown Springfield',
      assignedCases: 2,
      rating: 4.9,
      contact: '+1 (555) 987-6543'
    },
    {
      id: 'V002',
      name: 'Jordan Smith',
      status: 'busy',
      location: 'East Springfield',
      assignedCases: 1,
      rating: 4.8,
      contact: '+1 (555) 876-5432'
    },
    {
      id: 'V003',
      name: 'Casey Williams',
      status: 'available',
      location: 'West Springfield',
      assignedCases: 0,
      rating: 4.7,
      contact: '+1 (555) 765-4321'
    }
  ];

  const resources = [
    {
      id: 'R001',
      type: 'Medical Unit',
      location: 'Springfield General Hospital',
      status: 'available',
      capacity: '8 patients',
      contact: '+1 (555) 123-HOSP'
    },
    {
      id: 'R002',
      type: 'Evacuation Transport',
      location: 'Main Street Depot',
      status: 'deployed',
      capacity: '50 people',
      contact: '+1 (555) 123-TRAN'
    },
    {
      id: 'R003',
      type: 'Emergency Shelter',
      location: 'Springfield High School',
      status: 'active',
      capacity: '200 people',
      contact: '+1 (555) 123-SHEL'
    }
  ];

  const Sidebar = () => (
    <div className="w-64 bg-primary text-primary-foreground flex flex-col">
      <div className="p-4 border-b border-primary-foreground/20">
        <h2 className="text-lg font-semibold">Emergency Control</h2>
        <p className="text-sm text-primary-foreground/80">Springfield Command Center</p>
      </div>
      
      <nav className="flex-1 p-4 space-y-2">
        <Button
          variant={activeSection === 'overview' ? 'secondary' : 'ghost'}
          className="w-full justify-start text-primary-foreground hover:bg-primary-foreground/10"
          onClick={() => setActiveSection('overview')}
        >
          <BarChart3 className="h-4 w-4 mr-2" />
          Overview
        </Button>
        <Button
          variant={activeSection === 'sos' ? 'secondary' : 'ghost'}
          className="w-full justify-start text-primary-foreground hover:bg-primary-foreground/10"
          onClick={() => setActiveSection('sos')}
        >
          <AlertTriangle className="h-4 w-4 mr-2" />
          SOS Cases
        </Button>
        <Button
          variant={activeSection === 'volunteers' ? 'secondary' : 'ghost'}
          className="w-full justify-start text-primary-foreground hover:bg-primary-foreground/10"
          onClick={() => setActiveSection('volunteers')}
        >
          <Users className="h-4 w-4 mr-2" />
          Volunteers
        </Button>
        <Button
          variant={activeSection === 'resources' ? 'secondary' : 'ghost'}
          className="w-full justify-start text-primary-foreground hover:bg-primary-foreground/10"
          onClick={() => setActiveSection('resources')}
        >
          <Truck className="h-4 w-4 mr-2" />
          Resources
        </Button>
        <Button
          variant={activeSection === 'alerts' ? 'secondary' : 'ghost'}
          className="w-full justify-start text-primary-foreground hover:bg-primary-foreground/10"
          onClick={() => setActiveSection('alerts')}
        >
          <Radio className="h-4 w-4 mr-2" />
          Public Alerts
        </Button>
        <Button
          variant={activeSection === 'map' ? 'secondary' : 'ghost'}
          className="w-full justify-start text-primary-foreground hover:bg-primary-foreground/10"
          onClick={() => setActiveSection('map')}
        >
          <Map className="h-4 w-4 mr-2" />
          Live Map
        </Button>
      </nav>
      
      <div className="p-4 border-t border-primary-foreground/20">
        <Button
          variant="ghost"
          className="w-full justify-start text-primary-foreground hover:bg-primary-foreground/10"
          onClick={onLogout}
        >
          <LogOut className="h-4 w-4 mr-2" />
          Logout
        </Button>
      </div>
    </div>
  );

  return (
    <div className="h-screen bg-background flex">
      <Sidebar />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="bg-white border-b border-border p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl text-primary">Emergency Management System</h1>
              <p className="text-muted-foreground">Real-time disaster response coordination</p>
            </div>
            <div className="flex items-center space-x-4">
              <Badge variant="destructive" className="animate-pulse">
                {dashboardStats.activeSOS} Active SOS
              </Badge>
              <Button variant="outline" size="sm">
                <Bell className="h-4 w-4 mr-1" />
                Alerts
              </Button>
              <Button variant="outline" size="sm">
                <Settings className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 overflow-auto p-6">
          {activeSection === 'overview' && (
            <div className="space-y-6">
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-2">
                      <AlertTriangle className="h-8 w-8 text-red-500" />
                      <div>
                        <p className="text-2xl font-bold text-red-500">{dashboardStats.activeSOS}</p>
                        <p className="text-sm text-muted-foreground">Active SOS</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="h-8 w-8 text-green-500" />
                      <div>
                        <p className="text-2xl font-bold text-green-500">{dashboardStats.rescuesCompleted}</p>
                        <p className="text-sm text-muted-foreground">Rescues Today</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-2">
                      <UserCheck className="h-8 w-8 text-blue-500" />
                      <div>
                        <p className="text-2xl font-bold text-blue-500">{dashboardStats.volunteersActive}</p>
                        <p className="text-sm text-muted-foreground">Active Volunteers</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-2">
                      <Heart className="h-8 w-8 text-orange-500" />
                      <div>
                        <p className="text-2xl font-bold text-orange-500">{dashboardStats.criticalCases}</p>
                        <p className="text-sm text-muted-foreground">Critical Cases</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Recent Activity */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Recent SOS Requests</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {sosCases.slice(0, 3).map((sosCase) => (
                      <div key={sosCase.id} className="flex items-start space-x-3 p-3 border border-border rounded-lg">
                        <div className={`w-2 h-2 rounded-full mt-2 ${
                          sosCase.priority === 'critical' ? 'bg-red-500' : 
                          sosCase.priority === 'high' ? 'bg-orange-500' : 'bg-yellow-500'
                        }`} />
                        <div className="flex-1">
                          <h4 className="font-medium">{sosCase.name}</h4>
                          <p className="text-sm text-muted-foreground">{sosCase.address}</p>
                          <p className="text-xs text-muted-foreground">{sosCase.time}</p>
                        </div>
                        <Badge variant={
                          sosCase.status === 'unassigned' ? 'destructive' : 
                          sosCase.status === 'assigned' ? 'default' : 'secondary'
                        }>
                          {sosCase.status}
                        </Badge>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Volunteer Status</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {volunteers.slice(0, 3).map((volunteer) => (
                      <div key={volunteer.id} className="flex items-center justify-between p-3 border border-border rounded-lg">
                        <div>
                          <h4 className="font-medium">{volunteer.name}</h4>
                          <p className="text-sm text-muted-foreground">{volunteer.location}</p>
                        </div>
                        <Badge variant={
                          volunteer.status === 'active' ? 'default' : 
                          volunteer.status === 'busy' ? 'secondary' : 'outline'
                        }>
                          {volunteer.status}
                        </Badge>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {activeSection === 'sos' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl">SOS Cases Management</h2>
                <div className="flex items-center space-x-2">
                  <Select value={selectedZone} onValueChange={setSelectedZone}>
                    <SelectTrigger className="w-40">
                      <SelectValue placeholder="Filter by zone" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Zones</SelectItem>
                      <SelectItem value="north">North Zone</SelectItem>
                      <SelectItem value="south">South Zone</SelectItem>
                      <SelectItem value="east">East Zone</SelectItem>
                      <SelectItem value="west">West Zone</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid gap-4">
                {sosCases.map((sosCase) => (
                  <Card key={sosCase.id} className={`border-l-4 ${
                    sosCase.priority === 'critical' ? 'border-l-red-500' : 
                    sosCase.priority === 'high' ? 'border-l-orange-500' : 'border-l-yellow-500'
                  }`}>
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <h3 className="font-semibold">{sosCase.name}</h3>
                            <Badge variant={sosCase.priority === 'critical' ? 'destructive' : 'secondary'}>
                              {sosCase.priority.toUpperCase()}
                            </Badge>
                            <Badge variant={
                              sosCase.status === 'unassigned' ? 'destructive' : 
                              sosCase.status === 'assigned' ? 'default' : 'secondary'
                            }>
                              {sosCase.status.replace('-', ' ').toUpperCase()}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">Age: {sosCase.age} • {sosCase.disability}</p>
                          <p className="text-sm text-muted-foreground">Medical: {sosCase.medical}</p>
                          <div className="flex items-center space-x-4 mt-2">
                            <div className="flex items-center space-x-1">
                              <MapPin className="h-4 w-4 text-muted-foreground" />
                              <span className="text-sm">{sosCase.address}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Clock className="h-4 w-4 text-muted-foreground" />
                              <span className="text-sm">{sosCase.time}</span>
                            </div>
                          </div>
                          {sosCase.volunteer && (
                            <p className="text-sm text-green-600 mt-1">Assigned to: {sosCase.volunteer}</p>
                          )}
                        </div>
                      </div>
                      
                      <div className="flex space-x-2">
                        {sosCase.status === 'unassigned' && (
                          <Button size="sm" className="bg-accent hover:bg-accent/90">
                            <UserCheck className="h-4 w-4 mr-1" />
                            Assign Volunteer
                          </Button>
                        )}
                        <Button variant="outline" size="sm">
                          <Navigation className="h-4 w-4 mr-1" />
                          View on Map
                        </Button>
                        <Button variant="outline" size="sm">
                          <Phone className="h-4 w-4 mr-1" />
                          Contact
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {activeSection === 'alerts' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl">Public Alert System</h2>
                <Button className="bg-secondary hover:bg-secondary/90">
                  <Radio className="h-4 w-4 mr-1" />
                  Send Alert
                </Button>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Create New Alert</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="text-sm font-medium">Alert Title</label>
                    <Input placeholder="Enter alert title" />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Alert Message</label>
                    <Textarea placeholder="Enter detailed alert message" rows={3} />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium">Severity</label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select severity" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="critical">Critical</SelectItem>
                          <SelectItem value="high">High</SelectItem>
                          <SelectItem value="medium">Medium</SelectItem>
                          <SelectItem value="low">Low</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="text-sm font-medium">Target Area</label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select area" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Areas</SelectItem>
                          <SelectItem value="downtown">Downtown</SelectItem>
                          <SelectItem value="residential">Residential Areas</SelectItem>
                          <SelectItem value="industrial">Industrial Zone</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <Button className="w-full bg-secondary hover:bg-secondary/90">
                    <Send className="h-4 w-4 mr-1" />
                    Send Alert to All Citizens
                  </Button>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}