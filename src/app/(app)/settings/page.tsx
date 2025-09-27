import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Settings } from "lucide-react";

export default function SettingsPage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-muted-foreground">Manage your account and application settings.</p>
      </div>
      <Card className="min-h-[400px] flex flex-col items-center justify-center text-center">
        <CardHeader>
          <div className="mx-auto bg-muted p-4 rounded-full">
            <Settings className="h-10 w-10 text-muted-foreground" />
          </div>
          <CardTitle className="mt-4">Settings Page Coming Soon</CardTitle>
          <CardDescription>
            We are currently developing account and application settings. <br/>
            You will soon be able to manage your profile, notifications, and more.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">Thank you for your patience!</p>
        </CardContent>
      </Card>
    </div>
  );
}
