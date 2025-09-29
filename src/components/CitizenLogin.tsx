import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { ArrowLeft, Phone, Eye, EyeOff } from 'lucide-react';

interface CitizenLoginProps {
  onLogin: () => void;
  onBack: () => void;
}

export function CitizenLogin({ onLogin, onBack }: CitizenLoginProps) {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock authentication
    if (phoneNumber && password) {
      onLogin();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-100 via-white to-green-100 flex flex-col p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-8 pt-4">
        <Button 
          variant="ghost" 
          onClick={onBack}
          className="p-2 h-12 w-12 bg-white/80 hover:bg-white shadow-lg"
        >
          <ArrowLeft className="h-6 w-6" />
        </Button>
        <div className="text-center">
          <h1 className="text-xl text-primary">🛡️ SafeAssist</h1>
        </div>
        <div className="w-12" />
      </div>

      {/* Emergency SOS Button - Always accessible */}
      <Button 
        className="w-full h-24 bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-xl mb-8 shadow-2xl transform hover:scale-105 transition-all duration-200"
        onClick={() => alert('Emergency SOS activated! Help is on the way.')}
      >
        🚨 EMERGENCY SOS
      </Button>

      {/* Login Form */}
      <div className="flex-1 flex items-center justify-center">
        <Card className="w-full max-w-md shadow-2xl border-orange-200 bg-gradient-to-br from-white to-orange-50">
          <CardHeader className="text-center pb-4">
            <CardTitle className="text-2xl text-primary">Citizen Login</CardTitle>
            <p className="text-muted-foreground">
              Access your disaster support profile
            </p>
          </CardHeader>
          
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="phone" className="text-base">
                  Phone Number or User ID
                </Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+1 (555) 123-4567 or user123"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    className="pl-10 h-12 text-base bg-white border-orange-200 focus:border-primary"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-base">
                  Password
                </Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pr-10 h-12 text-base bg-white border-orange-200 focus:border-primary"
                    required
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 h-8 w-8 p-0"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              </div>

              <Button 
                type="submit" 
                className="w-full h-12 text-base bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white shadow-lg"
              >
                Sign In
              </Button>

              <div className="text-center space-y-2">
                <Button variant="link" className="text-sm text-primary">
                  Forgot Password?
                </Button>
                <p className="text-sm text-muted-foreground">
                  Don't have an account?{' '}
                  <Button variant="link" className="p-0 text-accent">
                    Register for SafeAssist
                  </Button>
                </p>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>

      {/* Accessibility Note */}
      <div className="mt-8 text-center text-sm text-foreground bg-white/80 p-4 rounded-xl shadow-lg">
        <p className="font-medium">Need help? Call our 24/7 accessibility helpline</p>
        <p className="text-primary text-base font-bold">📞 1-800-SAFE-HELP</p>
        <div className="flex justify-center space-x-4 mt-2">
          <span className="bg-red-100 text-red-800 px-2 py-1 rounded text-xs">Emergency: 911</span>
          <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">Ambulance: 911</span>
        </div>
      </div>
    </div>
  );
}