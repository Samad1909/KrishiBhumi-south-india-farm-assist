import { useState } from "react";
import { Sprout, Save } from "lucide-react";
import { getProfile, saveProfile } from "@/lib/storage";
import { toast } from "sonner";

export default function ProfilePage() {
  const [profile, setProfile] = useState(getProfile);
  const update = (key: string, value: string) => setProfile(p => ({ ...p, [key]: value }));

  const handleSave = () => {
    saveProfile(profile);
    toast.success("Profile saved!");
  };

  return (
    <div className="flex flex-col h-full">
      <header className="px-4 md:px-6 py-3 border-b border-border bg-background/80 backdrop-blur-sm">
        <div className="flex items-center gap-2 pl-10 md:pl-0">
          <Sprout className="h-5 w-5 text-primary" />
          <h1 className="text-lg font-semibold">Profile</h1>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto px-4 md:px-6 py-6">
        <div className="max-w-lg mx-auto space-y-4">
          {[
            { key: "name", label: "Name", placeholder: "Your name" },
            { key: "phone", label: "Phone", placeholder: "Your phone number" },
            { key: "location", label: "Location", placeholder: "Your farm location" },
          ].map(f => (
            <div key={f.key}>
              <label className="text-sm font-medium mb-1 block">{f.label}</label>
              <input
                value={(profile as any)[f.key]}
                onChange={e => update(f.key, e.target.value)}
                placeholder={f.placeholder}
                className="w-full px-4 py-3 rounded-xl border border-input bg-muted/50 text-sm focus:outline-none focus:ring-2 focus:ring-ring/30"
              />
            </div>
          ))}
          <button onClick={handleSave} className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-medium text-sm flex items-center justify-center gap-2 hover:opacity-90 transition-opacity">
            <Save className="h-4 w-4" /> Save Profile
          </button>
        </div>
      </div>
    </div>
  );
}
