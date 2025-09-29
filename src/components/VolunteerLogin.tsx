import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { ArrowLeft, Mail, Eye, EyeOff, UserPlus } from 'lucide-react';

interface VolunteerLoginProps {
  onLogin: () => void;
  onBack: () => void;
}

export function VolunteerLogin({ onLogin, onBack }: VolunteerLoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      onLogin();
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-8 pt-4">
        <Button 
          variant="ghost" 
          onClick={onBack}
          className="p-2 h-12 w-12"
        >
          <ArrowLeft className="h-6 w-6" />
        </Button>
        <h1 className="text-xl text-primary">SafeAssist</h1>
        <div className="w-12" />
      </div>

      {/* Login Form */}
      <div className="flex-1 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center pb-4">
            <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl text-accent-foreground">🤝</span>
            </div>
            <CardTitle className="text-2xl text-accent">Volunteer Portal</CardTitle>
            <p className="text-muted-foreground">
              Join the disaster response team
            </p>
          </CardHeader>
          
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-base">
                  Email Address
                </Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="volunteer@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10 h-12 text-base"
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
                    className="pr-10 h-12 text-base"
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
                className="w-full h-12 text-base bg-accent hover:bg-accent/90"
              >
                Sign In
              </Button>

              <div className="text-center space-y-2">
                <Button variant="link" className="text-sm text-primary">
                  Forgot Password?
                </Button>
                <p className="text-sm text-muted-foreground">
                  New volunteer?{' '}
                  <Button variant="link" className="p-0 text-accent">
                    <UserPlus className="h-4 w-4 mr-1" />
                    Register Now
                  </Button>
                </p>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>

      {/* Volunteer Info */}
      <div className="mt-8 text-center text-sm text-muted-foreground">
        <p>Volunteer with registered NGOs and emergency response teams</p>
        <p className="text-xs mt-2">Background verification required • Training provided</p>
      </div>
    </div>
  );
}