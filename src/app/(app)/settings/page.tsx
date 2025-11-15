
'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { users as getUsers } from "@/lib/data";
import { User } from "@/lib/types";
import React, { useEffect, useState } from "react";

export default function SettingsPage() {
  const { toast } = useToast();
  const [currentUser, setCurrentUser] = useState<User | undefined>(undefined);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setCurrentUser(getUsers()[0]);
    // Check for saved theme in localStorage or default to system preference
    const isDark = localStorage.getItem('theme') === 'dark' || 
                   (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches);
    setIsDarkMode(isDark);
    if (isDark) {
      document.documentElement.classList.add('dark');
    }
    setIsClient(true);
  }, []);

  const handleThemeChange = (checked: boolean) => {
    setIsDarkMode(checked);
    if (checked) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };
  
  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Profile Updated",
      description: "Your profile information has been saved.",
    });
  }

  if (!isClient || !currentUser) {
    return null; // Or a loading spinner
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-muted-foreground">
          Manage your account settings and set e-mail preferences.
        </p>
      </div>
      <Separator />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1">
          <h2 className="text-xl font-semibold">Profile</h2>
          <p className="text-sm text-muted-foreground">
            This information will be displayed publicly.
          </p>
        </div>
        <div className="md:col-span-2">
          <Card>
            <form onSubmit={handleProfileSave}>
              <CardContent className="pt-6 space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" defaultValue={currentUser.name} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" defaultValue={currentUser.email} />
                </div>
              </CardContent>
              <div className="flex justify-end p-6 pt-0">
                <Button type="submit">Save Changes</Button>
              </div>
            </form>
          </Card>
        </div>
      </div>

      <Separator />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1">
          <h2 className="text-xl font-semibold">Appearance</h2>
          <p className="text-sm text-muted-foreground">
            Customize the look and feel of the application.
          </p>
        </div>
        <div className="md:col-span-2">
           <Card>
             <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="dark-mode" className="font-medium">Dark Mode</Label>
                    <p className="text-xs text-muted-foreground">
                      Enable dark theme across the application.
                    </p>
                  </div>
                  <Switch id="dark-mode" checked={isDarkMode} onCheckedChange={handleThemeChange} />
                </div>
             </CardContent>
           </Card>
        </div>
      </div>

      <Separator />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1">
          <h2 className="text-xl font-semibold">Notifications</h2>
          <p className="text-sm text-muted-foreground">
            Manage how you receive notifications.
          </p>
        </div>
        <div className="md:col-span-2">
           <Card>
             <CardContent className="pt-6 space-y-4">
                <div className="flex items-center justify-between">
                    <div>
                        <Label htmlFor="proposal-updates" className="font-medium">Proposal Updates</Label>
                        <p className="text-xs text-muted-foreground">
                        Receive e-mails about status changes to your submitted proposals.
                        </p>
                    </div>
                    <Switch id="proposal-updates" defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                    <div>
                        <Label htmlFor="review-assignments" className="font-medium">Review Assignments</Label>
                        <p className="text-xs text-muted-foreground">
                        Get notified when you are assigned a new proposal to review.
                        </p>
                    </div>
                    <Switch id="review-assignments" />
                </div>
                 <div className="flex items-center justify-between">
                    <div>
                        <Label htmlFor="weekly-summary" className="font-medium">Weekly Summary</Label>
                        <p className="text-xs text-muted-foreground">
                        Receive a weekly summary of all evaluation activities.
                        </p>
                    </div>
                    <Switch id="weekly-summary" defaultChecked />
                </div>
             </CardContent>
           </Card>
        </div>
      </div>
    </div>
  );
}
