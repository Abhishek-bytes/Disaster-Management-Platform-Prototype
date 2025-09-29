import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { ArrowLeft, Shield, Eye, EyeOff } from 'lucide-react';

interface GovernmentLoginProps {
  onLogin: () => void;
  onBack: () => void;
}

export function GovernmentLogin({ onLogin, onBack }: GovernmentLoginProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username && password) {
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
        <Card className="w-full max-w-md border-2 border-primary/20">
          <CardHeader className="text-center pb-4">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="h-8 w-8 text-primary-foreground" />
            </div>
            <CardTitle className="text-2xl text-primary">Government Portal</CardTitle>
            <p className="text-muted-foreground">
              Authorized Personnel Only
            </p>
          </CardHeader>
          
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="username" className="text-base">
                  Government ID / Username
                </Label>
                <div className="relative">
                  <Shield className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                    id="username"
                    type="text"
                    placeholder="Enter your government ID"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="pl-10 h-12 text-base border-primary/20 focus:border-primary"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-base">
                  Secure Password
                </Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your secure password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pr-10 h-12 text-base border-primary/20 focus:border-primary"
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
                className="w-full h-12 text-base bg-primary hover:bg-primary/90"
              >
                Access Control Center
              </Button>

              <div className="text-center space-y-2">
                <Button variant="link" className="text-sm text-primary">
                  Contact IT Support
                </Button>
                <p className="text-xs text-muted-foreground">
                  Secure login protected by multi-factor authentication
                </p>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>

      {/* Security Notice */}
      <div className="mt-8 text-center text-sm text-muted-foreground">
        <p className="text-red-600 font-medium">⚠️ RESTRICTED ACCESS</p>
        <p className="text-xs mt-1">
          This system is for authorized government personnel only.
          <br />
          All activities are monitored and logged.
        </p>
      </div>
    </div>
  );
}