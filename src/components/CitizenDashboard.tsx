import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Switch } from './ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  Phone, 
  User, 
  Bell, 
  Shield, 
  MessageCircle, 
  Volume2, 
  Languages,
  Heart,
  MapPin,
  Clock,
  AlertTriangle,
  CheckCircle,
  Menu
} from 'lucide-react';

interface CitizenDashboardProps {
  onLogout: () => void;
}

export function CitizenDashboard({ onLogout }: CitizenDashboardProps) {
  const [isSafe, setIsSafe] = useState(true);
  const [activeTab, setActiveTab] = useState('home');

  const alerts = [
    {
      id: 1,
      type: 'warning',
      title: 'Flash Flood Warning - Downtown Area',
      message: 'Heavy rainfall expected in downtown area. Stay indoors and avoid low-lying areas. Evacuate if necessary.',
      time: '2 hours ago',
      severity: 'high',
      active: true
    },
    {
      id: 2,
      type: 'info',
      title: 'Evacuation Route Update',
      message: 'New shelter opened at Springfield Community Center. Free transportation available from Main Street.',
      time: '4 hours ago',
      severity: 'medium',
      active: true
    },
    {
      id: 3,
      type: 'success',
      title: 'All Clear - Power Restored',
      message: 'Power has been restored to the Oak Street area. Services are returning to normal.',
      time: '1 day ago',
      severity: 'low',
      active: false
    }
  ];

  const TabNavigation = () => (
    <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-r from-orange-500 to-green-500 shadow-lg">
      <div className="flex justify-around py-2">
        <Button
          variant={activeTab === 'home' ? 'secondary' : 'ghost'}
          className="flex flex-col items-center h-16 w-16 p-2 text-white hover:bg-white/20"
          onClick={() => setActiveTab('home')}
        >
          <Shield className="h-6 w-6 mb-1" />
          <span className="text-xs">Home</span>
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
        <Button
          variant={activeTab === 'chat' ? 'secondary' : 'ghost'}
          className="flex flex-col items-center h-16 w-16 p-2 text-white hover:bg-white/20"
          onClick={() => setActiveTab('chat')}
        >
          <MessageCircle className="h-6 w-6 mb-1" />
          <span className="text-xs">AI Help</span>
        </Button>
      </div>
    </div>
  );

  if (activeTab === 'home') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-100 via-white to-green-100 pb-20">
        {/* Header */}
        <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white p-4 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl">Hello, Sarah Johnson</h1>
              <p className="text-white/90 text-sm">Stay safe and informed</p>
            </div>
            <Button variant="ghost" size="sm" onClick={onLogout} className="text-white hover:bg-white/20">
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>

        <div className="p-4 space-y-6">
          {/* Emergency SOS Button */}
          <Button 
            className="w-full h-24 bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-xl shadow-2xl transform hover:scale-105 transition-all duration-200"
            onClick={() => alert('Emergency SOS activated! Your location has been shared with emergency services.')}
          >
            🚨 EMERGENCY SOS
          </Button>

          {/* Safety Status */}
          <Card className="border-2 border-green-200 shadow-xl bg-gradient-to-r from-green-50 to-emerald-50">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-6 h-6 rounded-full ${isSafe ? 'bg-green-500' : 'bg-red-500'} shadow-lg`} />
                  <div>
                    <h3 className="text-primary">Safety Status</h3>
                    <p className="text-sm text-muted-foreground">Let others know you're safe</p>
                  </div>
                </div>
                <Switch
                  checked={isSafe}
                  onCheckedChange={setIsSafe}
                />
              </div>
              <p className="mt-4 text-lg font-medium">
                {isSafe ? "✅ I'm Safe" : "⚠️ I Need Help"}
              </p>
            </CardContent>
          </Card>

          {/* Recent Alerts */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Bell className="h-5 w-5" />
                <span>Recent Alerts</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {alerts.slice(0, 2).map((alert) => (
                <div key={alert.id} className="flex items-start space-x-3 p-3 border border-border rounded-lg">
                  <div className={`w-2 h-2 rounded-full mt-2 ${
                    alert.severity === 'high' ? 'bg-red-500' : 
                    alert.severity === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
                  }`} />
                  <div className="flex-1">
                    <h4 className="text-sm">{alert.title}</h4>
                    <p className="text-xs text-muted-foreground mt-1">{alert.time}</p>
                  </div>
                  <Button variant="ghost" size="sm">
                    <Volume2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
              <Button variant="outline" className="w-full" onClick={() => setActiveTab('alerts')}>
                View All Alerts
              </Button>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                <Button variant="outline" className="h-16 flex flex-col items-center justify-center">
                  <Heart className="h-6 w-6 mb-1 text-red-500" />
                  <span className="text-sm">Medical Info</span>
                </Button>
                <Button variant="outline" className="h-16 flex flex-col items-center justify-center">
                  <Phone className="h-6 w-6 mb-1 text-accent" />
                  <span className="text-sm">Emergency Contacts</span>
                </Button>
                <Button variant="outline" className="h-16 flex flex-col items-center justify-center">
                  <MapPin className="h-6 w-6 mb-1 text-primary" />
                  <span className="text-sm">Safe Locations</span>
                </Button>
                <Button variant="outline" className="h-16 flex flex-col items-center justify-center">
                  <Languages className="h-6 w-6 mb-1 text-accent" />
                  <span className="text-sm">Translate</span>
                </Button>
              </div>
            </CardContent>
          </Card>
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
          <p className="text-primary-foreground/80 text-sm">Stay informed about your area</p>
        </div>

        <div className="p-4 space-y-4">
          {alerts.map((alert) => (
            <Card key={alert.id} className={`border-l-4 ${
              alert.severity === 'high' ? 'border-l-red-500' : 
              alert.severity === 'medium' ? 'border-l-yellow-500' : 'border-l-green-500'
            }`}>
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h3>{alert.title}</h3>
                      <Badge variant={alert.active ? 'destructive' : 'secondary'}>
                        {alert.active ? 'Active' : 'Resolved'}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">{alert.message}</p>
                    <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <Clock className="h-3 w-3" />
                        <span>{alert.time}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex space-x-2 mt-4">
                  <Button variant="outline" size="sm">
                    <Volume2 className="h-4 w-4 mr-1" />
                    Listen
                  </Button>
                  <Button variant="outline" size="sm">
                    <Languages className="h-4 w-4 mr-1" />
                    Translate
                  </Button>
                  <Button variant="outline" size="sm">
                    <CheckCircle className="h-4 w-4 mr-1" />
                    Understood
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

  if (activeTab === 'profile') {
    return (
      <div className="min-h-screen bg-background pb-20">
        {/* Header */}
        <div className="bg-primary text-primary-foreground p-4">
          <h1 className="text-xl">My Profile</h1>
          <p className="text-primary-foreground/80 text-sm">Keep your information updated</p>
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
                <p className="text-lg">Sarah Johnson</p>
              </div>
              <div>
                <label className="text-sm">Phone Number</label>
                <p>+1 (555) 123-4567</p>
              </div>
              <div>
                <label className="text-sm">Address</label>
                <p>123 Oak Street, Springfield, IL 62701</p>
              </div>
            </CardContent>
          </Card>

          {/* Medical Information */}
          <Card className="border-red-200">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Heart className="h-5 w-5 text-red-500" />
                <span>Medical Information</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm">Disability Type</label>
                <p>Mobility - Wheelchair User</p>
              </div>
              <div>
                <label className="text-sm">Medical Conditions</label>
                <p>Diabetes, High Blood Pressure</p>
              </div>
              <div>
                <label className="text-sm">Medications</label>
                <p>Insulin, Metformin, Lisinopril</p>
              </div>
              <div>
                <label className="text-sm">Assistive Devices</label>
                <p>Electric Wheelchair, Glucose Monitor</p>
              </div>
            </CardContent>
          </Card>

          {/* Emergency Contacts */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Phone className="h-5 w-5 text-accent" />
                <span>Emergency Contacts</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between items-center p-3 border border-border rounded-lg">
                <div>
                  <p>John Johnson (Spouse)</p>
                  <p className="text-sm text-muted-foreground">+1 (555) 123-4568</p>
                </div>
              </div>
              <div className="flex justify-between items-center p-3 border border-border rounded-lg">
                <div>
                  <p>Dr. Emily Chen (Primary Care)</p>
                  <p className="text-sm text-muted-foreground">+1 (555) 987-6543</p>
                </div>
              </div>
              <Button variant="outline" className="w-full">
                Add Emergency Contact
              </Button>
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

  if (activeTab === 'chat') {
    return (
      <div className="min-h-screen bg-background pb-20 flex flex-col">
        {/* Header */}
        <div className="bg-primary text-primary-foreground p-4">
          <h1 className="text-xl">AI First Aid Assistant</h1>
          <p className="text-primary-foreground/80 text-sm">Get immediate help and guidance</p>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 p-4 space-y-4">
          <div className="bg-accent/10 p-4 rounded-lg">
            <p className="text-sm">👋 Hello Sarah! I'm your AI assistant. I can help with:</p>
            <ul className="text-sm mt-2 space-y-1">
              <li>• First aid guidance</li>
              <li>• Emergency procedures</li>
              <li>• Safety instructions</li>
              <li>• Medication reminders</li>
            </ul>
          </div>
          
          <div className="bg-gray-100 p-3 rounded-lg ml-8">
            <p className="text-sm">I'm having trouble breathing and feel dizzy</p>
          </div>

          <div className="bg-accent/10 p-4 rounded-lg">
            <p className="text-sm">I understand you're having breathing difficulties. This could be serious:</p>
            <div className="mt-2 p-3 bg-red-50 border border-red-200 rounded">
              <p className="text-sm text-red-800">🚨 Immediate Action Required:</p>
              <ol className="text-sm mt-1 space-y-1">
                <li>1. Sit upright in a comfortable position</li>
                <li>2. Try to stay calm and breathe slowly</li>
                <li>3. Use your inhaler if you have one</li>
                <li>4. Call 911 immediately</li>
              </ol>
            </div>
            <Button className="mt-3 bg-secondary hover:bg-secondary/90">
              🚨 Call Emergency Services
            </Button>
          </div>
        </div>

        {/* Chat Input */}
        <div className="p-4 border-t border-border">
          <div className="flex space-x-2">
            <Button variant="outline" className="flex-1">
              Type your message...
            </Button>
            <Button variant="outline" size="icon">
              <Volume2 className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <TabNavigation />
      </div>
    );
  }

  return null;
}