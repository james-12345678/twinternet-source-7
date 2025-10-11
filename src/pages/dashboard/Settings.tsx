import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import {
  User,
  Settings2,
  Bell,
  Shield,
  Download,
  Trash2,
  Moon,
  Sun,
  Volume2,
  Mail,
  Smartphone,
} from "lucide-react";

const Settings = () => {
  const { user, logout, updateUser } = useAuth();
  const navigate = useNavigate();

  // Profile form state
  const [profileData, setProfileData] = useState({
    name: user?.name || "",
    email: user?.email || "",
  });
  const [isProfileSaving, setIsProfileSaving] = useState(false);

  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    dailyReminders: true,
    weeklyReport: false,
  });

  const [privacy, setPrivacy] = useState({
    shareProgress: true,
    allowAnalytics: true,
    publicProfile: false,
  });

  const [twinSettings, setTwinSettings] = useState({
    personality: "friendly",
    responseStyle: "detailed",
    learningMode: "active",
  });

  const [deleteConfirmStep, setDeleteConfirmStep] = useState(0);
  const [deleteConfirmText, setDeleteConfirmText] = useState("");

  // Profile save handler
  const handleSaveProfile = async () => {
    setIsProfileSaving(true);
    try {
      updateUser(profileData);
      alert("Profile saved successfully!");
    } catch (error) {
      alert("Failed to save profile. Please try again.");
    } finally {
      setIsProfileSaving(false);
    }
  };

  const handleDeleteAccount = () => {
    if (deleteConfirmStep === 0) {
      setDeleteConfirmStep(1);
    } else if (deleteConfirmStep === 1) {
      if (deleteConfirmText === "DELETE") {
        setDeleteConfirmStep(2);
      }
    } else if (deleteConfirmStep === 2) {
      // Actually delete the account
      alert("Account would be deleted (not implemented in demo)");
      setDeleteConfirmStep(0);
      setDeleteConfirmText("");
    }
  };

  const resetDeleteConfirmation = () => {
    setDeleteConfirmStep(0);
    setDeleteConfirmText("");
  };

  return (
    <div className="p-3 sm:p-4 max-w-4xl mx-auto mobile-scroll-safe">
      <div className="mb-3 sm:mb-4">
        <h1 className="text-sm sm:text-base font-bold mb-2 bg-gradient-to-r from-cyan-500 to-blue-500 bg-clip-text text-transparent">
          Settings
        </h1>
        <p className="text-xs text-foreground font-medium">
          Manage your account, Twin behavior, and preferences
        </p>
      </div>

      <div className="grid gap-3 sm:gap-4">
        {/* Profile Settings */}
        <Card className="bg-gradient-to-br from-white to-neural-blue/8 border-electric-teal/30 shadow-md">
          <CardHeader className="p-3 sm:p-4">
            <CardTitle className="flex items-center gap-2 text-xs">
              <User className="h-4 w-4 sm:h-5 sm:w-5" />
              Profile
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 p-3 sm:p-4 pt-0">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1 sm:space-y-2">
                <Label htmlFor="name" className="text-xs">
                  Full Name
                </Label>
                <Input
                  id="name"
                  value={profileData.name}
                  onChange={(e) => setProfileData(prev => ({ ...prev, name: e.target.value }))}
                  className="text-xs"
                />
              </div>
              <div className="space-y-1 sm:space-y-2">
                <Label htmlFor="email" className="text-xs">
                  Email
                </Label>
                <Input
                  id="email"
                  value={profileData.email}
                  onChange={(e) => setProfileData(prev => ({ ...prev, email: e.target.value }))}
                  className="text-xs"
                />
              </div>
            </div>
            <Button
              size="sm"
              className="text-xs w-full sm:w-auto"
              onClick={handleSaveProfile}
              disabled={isProfileSaving}
            >
              {isProfileSaving ? "Saving..." : "Save Changes"}
            </Button>
          </CardContent>
        </Card>

        {/* Twin Behavior */}
        <Card className="bg-gradient-to-br from-white to-electric-teal/8 border-cyber-blue/30 shadow-md">
          <CardHeader className="p-3 sm:p-4">
            <CardTitle className="flex items-center gap-2 text-xs">
              <Settings2 className="h-4 w-4 sm:h-5 sm:w-5 text-electric-teal" />
              Twin Behavior
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 p-3 sm:p-4 pt-0">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              <div className="space-y-1 sm:space-y-2">
                <Label className="text-xs">Personality Style</Label>
                <div className="flex flex-wrap gap-1 sm:gap-2">
                  <Button
                    size="sm"
                    className="text-[10px] sm:text-xs"
                    variant={
                      twinSettings.personality === "friendly"
                        ? "default"
                        : "outline"
                    }
                    onClick={() =>
                      setTwinSettings({
                        ...twinSettings,
                        personality: "friendly",
                      })
                    }
                  >
                    Friendly
                  </Button>
                  <Button
                    size="sm"
                    className="text-[10px] sm:text-xs"
                    variant={
                      twinSettings.personality === "professional"
                        ? "default"
                        : "outline"
                    }
                    onClick={() =>
                      setTwinSettings({
                        ...twinSettings,
                        personality: "professional",
                      })
                    }
                  >
                    Professional
                  </Button>
                </div>
              </div>

              <div className="space-y-1 sm:space-y-2">
                <Label className="text-xs">Response Style</Label>
                <div className="flex flex-wrap gap-1 sm:gap-2">
                  <Button
                    size="sm"
                    className="text-[10px] sm:text-xs"
                    variant={
                      twinSettings.responseStyle === "brief"
                        ? "default"
                        : "outline"
                    }
                    onClick={() =>
                      setTwinSettings({
                        ...twinSettings,
                        responseStyle: "brief",
                      })
                    }
                  >
                    Brief
                  </Button>
                  <Button
                    size="sm"
                    className="text-[10px] sm:text-xs"
                    variant={
                      twinSettings.responseStyle === "detailed"
                        ? "default"
                        : "outline"
                    }
                    onClick={() =>
                      setTwinSettings({
                        ...twinSettings,
                        responseStyle: "detailed",
                      })
                    }
                  >
                    Detailed
                  </Button>
                </div>
              </div>

              <div className="space-y-1 sm:space-y-2">
                <Label className="text-xs">Learning Mode</Label>
                <div className="flex flex-wrap gap-1 sm:gap-2">
                  <Button
                    size="sm"
                    className="text-[10px] sm:text-xs"
                    variant={
                      twinSettings.learningMode === "active"
                        ? "default"
                        : "outline"
                    }
                    onClick={() =>
                      setTwinSettings({
                        ...twinSettings,
                        learningMode: "active",
                      })
                    }
                  >
                    Active
                  </Button>
                  <Button
                    size="sm"
                    className="text-[10px] sm:text-xs"
                    variant={
                      twinSettings.learningMode === "passive"
                        ? "default"
                        : "outline"
                    }
                    onClick={() =>
                      setTwinSettings({
                        ...twinSettings,
                        learningMode: "passive",
                      })
                    }
                  >
                    Passive
                  </Button>
                </div>
              </div>
            </div>

            <div className="pt-3">
              <div className="text-xs text-foreground/80 space-y-1">
                <p className="text-[10px] sm:text-xs">
                  <strong className="text-[10px] sm:text-xs">
                    Current Status:
                  </strong>{" "}
                  {user?.completedAutobiography
                    ? "Ready for advanced training"
                    : "Learning your basics"}
                </p>
                <p className="text-[10px] sm:text-xs">
                  <strong className="text-[10px] sm:text-xs">
                    Training Progress:
                  </strong>{" "}
                  68% complete
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card className="bg-gradient-to-br from-white to-ai-accent/8 border-neural-blue/30 shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xs">
              <Bell className="h-5 w-5" />
              Notifications
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-foreground/80" />
                  <div>
                    <Label className="text-xs">Email Notifications</Label>
                    <p className="text-xs text-foreground/80">
                      Receive updates via email
                    </p>
                  </div>
                </div>
                <Switch
                  checked={notifications.email}
                  onCheckedChange={(checked) =>
                    setNotifications({ ...notifications, email: checked })
                  }
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Smartphone className="h-4 w-4 text-foreground/80" />
                  <div>
                    <Label className="text-xs">Push Notifications</Label>
                    <p className="text-xs text-foreground/80">
                      Browser notifications
                    </p>
                  </div>
                </div>
                <Switch
                  checked={notifications.push}
                  onCheckedChange={(checked) =>
                    setNotifications({ ...notifications, push: checked })
                  }
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Bell className="h-4 w-4 text-foreground/80" />
                  <div>
                    <Label className="text-xs">Daily Task Reminders</Label>
                    <p className="text-xs text-foreground/80">
                      Get reminded to complete daily tasks
                    </p>
                  </div>
                </div>
                <Switch
                  checked={notifications.dailyReminders}
                  onCheckedChange={(checked) =>
                    setNotifications({
                      ...notifications,
                      dailyReminders: checked,
                    })
                  }
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Volume2 className="h-4 w-4 text-foreground/80" />
                  <div>
                    <Label className="text-xs">Weekly Progress Report</Label>
                    <p className="text-xs text-foreground/80">
                      Summary of your week
                    </p>
                  </div>
                </div>
                <Switch
                  checked={notifications.weeklyReport}
                  onCheckedChange={(checked) =>
                    setNotifications({
                      ...notifications,
                      weeklyReport: checked,
                    })
                  }
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Privacy & Data */}
        <Card className="bg-gradient-to-br from-white to-cyber-blue/8 border-electric-teal/30 shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xs">
              <Shield className="h-5 w-5" />
              Privacy & Data
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-xs">
                    Share Progress with Community
                  </Label>
                  <p className="text-xs text-foreground/80">
                    Allow others to see your achievements
                  </p>
                </div>
                <Switch
                  checked={privacy.shareProgress}
                  onCheckedChange={(checked) =>
                    setPrivacy({ ...privacy, shareProgress: checked })
                  }
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-xs">Analytics & Insights</Label>
                  <p className="text-xs text-foreground/80">
                    Help improve the platform
                  </p>
                </div>
                <Switch
                  checked={privacy.allowAnalytics}
                  onCheckedChange={(checked) =>
                    setPrivacy({ ...privacy, allowAnalytics: checked })
                  }
                />
              </div>
            </div>

            <Separator />

            <div className="space-y-3">
              <Label className="text-xs font-medium">Data Management</Label>
              <div className="flex gap-3">
                <Button
                  size="sm"
                  variant="outline"
                  className="flex items-center gap-2"
                >
                  <Download className="h-4 w-4" />
                  Export Data
                </Button>
                <AlertDialog
                  onOpenChange={(open) => !open && resetDeleteConfirmation()}
                >
                  <AlertDialogTrigger asChild>
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex items-center gap-2 text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                      Delete Account
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle className="text-red-600">
                        {deleteConfirmStep === 0 && "Delete Account?"}
                        {deleteConfirmStep === 1 && "Confirm Deletion"}
                        {deleteConfirmStep === 2 && "Final Confirmation"}
                      </AlertDialogTitle>
                      <AlertDialogDescription asChild>
                        <div>
                          {deleteConfirmStep === 0 && (
                            <div>
                              <p>
                                Are you sure you want to delete your account?
                                This action cannot be undone and will:
                              </p>
                              <ul className="list-disc list-inside mt-2 space-y-1">
                                <li>Permanently delete all your data</li>
                                <li>
                                  Remove your Twin and all training progress
                                </li>
                                <li>Delete all your volumes and memories</li>
                                <li>Cancel any active subscriptions</li>
                              </ul>
                            </div>
                          )}
                          {deleteConfirmStep === 1 && (
                            <div className="space-y-4">
                              <p>
                                To confirm deletion, please type "DELETE" in the
                                box below:
                              </p>
                              <Input
                                placeholder="Type DELETE to confirm"
                                value={deleteConfirmText}
                                onChange={(e) =>
                                  setDeleteConfirmText(e.target.value)
                                }
                                className="text-center"
                              />
                            </div>
                          )}
                          {deleteConfirmStep === 2 && (
                            <p className="text-red-600 font-medium">
                              This is your final chance. Are you absolutely
                              certain you want to permanently delete your
                              account? This action is irreversible.
                            </p>
                          )}
                        </div>
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel onClick={resetDeleteConfirmation}>
                        Cancel
                      </AlertDialogCancel>
                      <AlertDialogAction
                        onClick={handleDeleteAccount}
                        className="bg-red-600 hover:bg-red-700"
                        disabled={
                          deleteConfirmStep === 1 &&
                          deleteConfirmText !== "DELETE"
                        }
                      >
                        {deleteConfirmStep === 0 && "Continue"}
                        {deleteConfirmStep === 1 && "Confirm"}
                        {deleteConfirmStep === 2 && "Delete Account Forever"}
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Training Program Controls */}
        <Card className="bg-gradient-to-br from-white to-neural-blue/8 border-ai-accent/30 shadow-md">
          <CardHeader>
            <CardTitle className="text-xs">Training Program</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Button variant="outline" className="flex items-center gap-2">
                Pause Training
              </Button>
              <Button
                variant="outline"
                className="flex items-center gap-2 text-orange-600"
              >
                Restart Program
              </Button>
            </div>
            <div className="text-xs text-foreground/80">
              <p className="text-xs">
                <strong className="text-xs">Note:</strong> Pausing training will
                stop daily task generation. Restarting will reset your Twin's
                learning progress.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Account Actions */}
        <Card className="bg-gradient-to-br from-white to-electric-teal/8 border-cyber-blue/30 shadow-md">
          <CardContent className="p-4">
            <div className="flex justify-between items-center">
              <div>
                <Label className="text-xs font-medium">Account</Label>
                <p className="text-xs text-foreground/80">
                  Manage your account status
                </p>
              </div>
              <Button
                variant="outline"
                onClick={() => { logout(); navigate("/"); }}
                className="text-red-600 hover:text-red-700 hover:bg-red-50"
              >
                Sign Out
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Settings;
