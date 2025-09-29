import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Shield, Heart, Users } from 'lucide-react';

interface UserTypeSelectionProps {
  onSelectUserType: (type: 'citizen' | 'volunteer' | 'government') => void;
}

export function UserTypeSelection({ onSelectUserType }: UserTypeSelectionProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-100 via-white to-green-100 flex flex-col items-center justify-center p-4">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="flex items-center justify-center mb-4">
          <span className="text-4xl mr-2">🛡️</span>
          <h1 className="text-4xl text-primary">SafeAssist</h1>
        </div>
        <p className="text-xl text-foreground max-w-2xl font-medium">
          Inclusive Disaster Support System
        </p>
        <p className="text-lg text-muted-foreground mt-2">
          Real-time assistance for disabled, elderly, volunteers, and authorities
        </p>
      </div>

      {/* User Type Cards */}
      <div className="w-full max-w-4xl grid md:grid-cols-3 gap-6">
        {/* Citizen/Disabled/Elderly */}
        <Card 
          className="border-2 border-orange-200 hover:border-primary transition-colors cursor-pointer group shadow-lg bg-gradient-to-br from-orange-50 to-white"
          onClick={() => onSelectUserType('citizen')}
        >
          <CardHeader className="text-center">
            <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform shadow-lg">
              <Heart className="h-8 w-8 text-white" />
            </div>
            <CardTitle className="text-primary text-xl">I Need Support</CardTitle>
            <p className="text-sm text-muted-foreground">
              For disabled, elderly citizens and vulnerable individuals
            </p>
          </CardHeader>
          <CardContent>
            <ul className="text-sm space-y-2 text-muted-foreground mb-6">
              <li>• Request emergency assistance</li>
              <li>• Receive disaster warnings</li>
              <li>• AI first aid support</li>
              <li>• Share safety status</li>
            </ul>
            <Button className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white shadow-lg">
              Continue as Citizen
            </Button>
          </CardContent>
        </Card>

        {/* Volunteer/NGO */}
        <Card 
          className="border-2 border-green-200 hover:border-accent transition-colors cursor-pointer group shadow-lg bg-gradient-to-br from-green-50 to-white"
          onClick={() => onSelectUserType('volunteer')}
        >
          <CardHeader className="text-center">
            <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform shadow-lg">
              <Users className="h-8 w-8 text-white" />
            </div>
            <CardTitle className="text-accent text-xl">I Want to Help</CardTitle>
            <p className="text-sm text-muted-foreground">
              For NGO staff, volunteers and community helpers
            </p>
          </CardHeader>
          <CardContent>
            <ul className="text-sm space-y-2 text-muted-foreground mb-6">
              <li>• See people who need help</li>
              <li>• Accept rescue missions</li>
              <li>• Navigate to locations</li>
              <li>• Coordinate with teams</li>
            </ul>
            <Button className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white shadow-lg">
              Join as Volunteer
            </Button>
          </CardContent>
        </Card>

        {/* Government/Authority */}
        <Card 
          className="border-2 border-blue-200 hover:border-primary transition-colors cursor-pointer group shadow-lg bg-gradient-to-br from-blue-50 to-white"
          onClick={() => onSelectUserType('government')}
        >
          <CardHeader className="text-center">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform shadow-lg">
              <Shield className="h-8 w-8 text-white" />
            </div>
            <CardTitle className="text-primary text-xl">Authority Portal</CardTitle>
            <p className="text-sm text-muted-foreground">
              For government officials and emergency coordinators
            </p>
          </CardHeader>
          <CardContent>
            <ul className="text-sm space-y-2 text-muted-foreground mb-6">
              <li>• Monitor disaster operations</li>
              <li>• Manage resources</li>
              <li>• Send public warnings</li>
              <li>• Coordinate response teams</li>
            </ul>
            <Button className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg">
              Access Control Center
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Emergency Notice */}
      <div className="mt-12 text-center">
        <Button 
          className="h-20 w-20 rounded-full bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-xl shadow-2xl transform hover:scale-105 transition-all duration-200"
          onClick={() => alert('Emergency services contacted! Help is on the way.')}
        >
          SOS
        </Button>
        <p className="text-sm text-foreground mt-4 font-medium">
          Available 24/7 • Multiple Languages • Screen Reader Compatible • Dial 911 for Emergency
        </p>
        <div className="flex justify-center space-x-4 mt-2 text-sm">
          <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full">📞 911</span>
          <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full">🚑 Emergency</span>
          <span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full">🔥 Fire</span>
          <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full">👮 Police</span>
        </div>
      </div>
    </div>
  );
}