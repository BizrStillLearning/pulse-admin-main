import { useState, useEffect } from "react";
import { Save, Bell, Shield, User, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence, Variants } from "framer-motion";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: "easeOut" as const,
    },
  },
};

const tabVariants: Variants = {
  hidden: { opacity: 0, x: 20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.35,
      ease: "easeOut" as const,
    },
  },
  exit: { opacity: 0, x: -20, transition: { duration: 0.3 } },
};

export default function SettingsPage() {
  const { toast } = useToast();
  const { t, i18n } = useTranslation();

  const [settings, setSettings] = useState({
    siteName: "Admin Dashboard",
    siteDescription: "Modern admin panel for managing your business",
    language: localStorage.getItem("language") || "en",
    timezone: localStorage.getItem("timezone") || "UTC",
    emailNotifications: true,
    pushNotifications: false,
    darkMode: false,
    twoFactorAuth: false,
  });

  const [activeTab, setActiveTab] = useState("General");
  const [currentTime, setCurrentTime] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      const formatter = new Intl.DateTimeFormat("en-US", {
        timeZone: settings.timezone,
        dateStyle: "full",
        timeStyle: "medium",
      });
      setCurrentTime(formatter.format(new Date()));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, [settings.timezone]);

  useEffect(() => {
    i18n.changeLanguage(settings.language);
    localStorage.setItem("language", settings.language);
    localStorage.setItem("timezone", settings.timezone);
  }, [settings.language, settings.timezone, i18n]);

  const handleSave = () => {
    i18n.changeLanguage(settings.language);
    localStorage.setItem("language", settings.language);
    localStorage.setItem("timezone", settings.timezone);

    toast({
      title: t("settings.saved"),
      description: `${settings.language.toUpperCase()} • ${settings.timezone}`,
    });
  };

  const handleInputChange = (key: string, value: string | boolean) => {
    setSettings((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  return (
      <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          exit="hidden"
          className="container mx-auto px-4 py-8"
      >
        <motion.div variants={itemVariants}>
          <h1 className="text-3xl font-bold text-foreground mb-2">
            {t("settings.title")}
          </h1>
          <p className="text-muted-foreground">{t("settings.description")}</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
          {/* Sidebar Tabs */}
          <motion.div
              variants={itemVariants}
              className="lg:col-span-1 h-80  bg-card rounded-xl border border-border p-6 space-y-2 shadow-md"
          >
            <h3 className="font-semibold text-foreground mb-4">Categories</h3>
            {[
              { icon: Globe, label: "General" },
              { icon: Bell, label: "Notifications" },
              { icon: Shield, label: "Security" },
              { icon: User, label: "Profile" },
            ].map((item) => (
                <motion.button
                    key={item.label}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setActiveTab(item.label)}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-colors ${
                        activeTab === item.label
                            ? "bg-primary text-primary-foreground"
                            : "hover:bg-muted text-muted-foreground hover:text-foreground"
                    }`}
                >
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </motion.button>
            ))}
          </motion.div>

          {/* Settings Content */}
          <div className="lg:col-span-2 space-y-6">
            <AnimatePresence mode="wait">

              {activeTab === "General" && (
                  <motion.div
                      key="general"
                      variants={tabVariants}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      className="bg-card rounded-xl border border-border p-6 shadow-md"
                  >
                    <h3 className="text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
                      <Globe className="w-5 h-5" />
                      General Settings
                    </h3>
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="siteName">Site Name</Label>
                          <Input
                              id="siteName"
                              value={settings.siteName}
                              onChange={(e) =>
                                  handleInputChange("siteName", e.target.value)
                              }
                              placeholder="Enter site name"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="language">Language</Label>
                          <Select
                              value={settings.language}
                              onValueChange={(value) =>
                                  handleInputChange("language", value)
                              }
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select language" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="en">English</SelectItem>
                              <SelectItem value="es">Español</SelectItem>
                              <SelectItem value="fr">Français</SelectItem>
                              <SelectItem value="de">Deutsch</SelectItem>
                              <SelectItem value="ja">日本語</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="siteDescription">Site Description</Label>
                        <Textarea
                            id="siteDescription"
                            value={settings.siteDescription}
                            onChange={(e) =>
                                handleInputChange("siteDescription", e.target.value)
                            }
                            placeholder="Enter site description"
                            rows={3}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="timezone">Timezone</Label>
                        <Select
                            value={settings.timezone}
                            onValueChange={(value) =>
                                handleInputChange("timezone", value)
                            }
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select timezone" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="America/New_York">
                              America/New_York (EST)
                            </SelectItem>
                            <SelectItem value="Europe/London">
                              Europe/London (GMT)
                            </SelectItem>
                            <SelectItem value="Europe/Paris">
                              Europe/Paris (CET)
                            </SelectItem>
                            <SelectItem value="Asia/Tokyo">
                              Asia/Tokyo (JST)
                            </SelectItem>
                            <SelectItem value="Australia/Sydney">
                              Australia/Sydney (AEDT)
                            </SelectItem>
                            <SelectItem value="Africa/Johannesburg">
                              Africa/Johannesburg (SAST)
                            </SelectItem>
                            <SelectItem value="UTC">UTC</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label>Current Time</Label>
                        <div className="p-3 rounded-md border bg-muted">
                          {currentTime}
                        </div>
                      </div>
                    </div>
                  </motion.div>
              )}

              {activeTab === "Notifications" && (
                  <motion.div
                      key="notifications"
                      variants={tabVariants}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      className="bg-card rounded-xl border border-border p-6 shadow-md"
                  >
                    <h3 className="text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
                      <Bell className="w-5 h-5" />
                      Notification Settings
                    </h3>
                    <div className="space-y-6 mb-8">
                      {[
                        {
                          id: "emailNotifications",
                          label: "Email Notifications",
                          description: "Receive notifications via email",
                          value: settings.emailNotifications,
                        },
                        {
                          id: "pushNotifications",
                          label: "Push Notifications",
                          description: "Receive push notifications in browser",
                          value: settings.pushNotifications,
                        },
                        {
                          id: "darkMode",
                          label: "Dark Mode",
                          description:
                              "Enable dark theme (controlled by header toggle)",
                          value: settings.darkMode,
                        },
                      ].map(({ id, label, description, value }) => (
                          <div
                              key={id}
                              className="flex items-center justify-between"
                          >
                            <div className="space-y-0.5">
                              <Label htmlFor={id}>{label}</Label>
                              <p className="text-sm text-muted-foreground">
                                {description}
                              </p>
                            </div>
                            <Switch
                                id={id}
                                checked={value}
                                onCheckedChange={(checked) =>
                                    handleInputChange(id, checked)
                                }
                            />
                          </div>
                      ))}
                    </div>

                  </motion.div>
              )}


              {activeTab === "Security" && (
                  <motion.div
                      key="security"
                      variants={tabVariants}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      className="bg-card rounded-xl border border-border p-6 shadow-md"
                  >
                    <h3 className="text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
                      <Shield className="w-5 h-5" />
                      Security Settings
                    </h3>
                    <div className="space-y-6">
                      <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                          <Label htmlFor="twoFactorAuth">
                            Two-Factor Authentication
                          </Label>
                          <p className="text-sm text-muted-foreground">
                            Add an extra layer of security to your account
                          </p>
                        </div>
                        <Switch
                            id="twoFactorAuth"
                            checked={settings.twoFactorAuth}
                            onCheckedChange={(checked) =>
                                handleInputChange("twoFactorAuth", checked)
                            }
                        />
                      </div>
                      <div className="space-y-4">
                        {[
                          { id: "currentPassword", label: "Current Password" },
                          { id: "newPassword", label: "New Password" },
                          { id: "confirmPassword", label: "Confirm New Password" },
                        ].map(({ id, label }) => (
                            <div key={id} className="space-y-2">
                              <Label htmlFor={id}>{label}</Label>
                              <Input
                                  id={id}
                                  type="password"
                                  placeholder={`Enter ${label.toLowerCase()}`}
                              />
                            </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
              )}

              {activeTab === "Profile" && (
                  <motion.div
                      key="profile"
                      variants={tabVariants}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      className="bg-card rounded-xl border border-border p-6 shadow-md"
                  >
                    <h3 className="text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
                      <User className="w-5 h-5" />
                      Profile Settings
                    </h3>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name</Label>
                        <Input id="name" placeholder="Enter your name" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address</Label>
                        <Input
                            id="email"
                            type="email"
                            placeholder="Enter your email"
                        />
                      </div>
                    </div>
                  </motion.div>
              )}
            </AnimatePresence>

            {/* Save Button */}
            <motion.div
                variants={itemVariants}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="flex justify-end"
            >
              <Button onClick={handleSave} className="gap-2">
                <Save className="w-4 h-4" />
                Save Settings
              </Button>
            </motion.div>
          </div>
        </div>
      </motion.div>
  );
}
