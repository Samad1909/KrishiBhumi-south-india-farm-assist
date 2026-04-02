import { useState } from "react";
import { Sprout, Save, Check } from "lucide-react";
import { getProfile, saveProfile } from "@/lib/storage";
import { toast } from "sonner";

const KERALA_DISTRICTS = [
  "Kasaragod", "Kannur", "Kozhikode", "Wayanad", "Malappuram", "Palakkad",
  "Thrissur", "Ernakulam", "Idukki", "Kottayam", "Alappuzha",
  "Pathanamthitta", "Kollam", "Thiruvananthapuram",
];

const KARNATAKA_DISTRICTS = [
  "Dakshina Kannada", "Udupi", "Kodagu", "Mysore", "Chikmagalur", "Hassan",
];

const ALL_DISTRICTS = [...KERALA_DISTRICTS, ...KARNATAKA_DISTRICTS];

const CROP_OPTIONS = [
  "Coconut", "Arecanut", "Pepper", "Paddy", "Banana", "Coffee", "Rubber", "Cardamom",
];

export default function ProfilePage() {
  const [profile, setProfile] = useState(getProfile);
  const update = (key: string, value: string | string[]) => setProfile(p => ({ ...p, [key]: value }));

  const toggleCrop = (crop: string) => {
    const current = profile.crops || [];
    const updated = current.includes(crop) ? current.filter(c => c !== crop) : [...current, crop];
    update("crops", updated);
  };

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
        <div className="max-w-lg mx-auto space-y-6">
          {/* Basic Profile */}
          <div className="space-y-4">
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
          </div>

          {/* Farm Details */}
          <div className="space-y-4">
            <h2 className="text-base font-semibold border-b border-border pb-2">Farm Details</h2>

            {/* District */}
            <div>
              <label className="text-sm font-medium mb-1 block">District</label>
              <select
                value={profile.district || ""}
                onChange={e => update("district", e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-input bg-muted/50 text-sm focus:outline-none focus:ring-2 focus:ring-ring/30 appearance-none"
              >
                <option value="">Select district</option>
                <optgroup label="Kerala">
                  {KERALA_DISTRICTS.map(d => <option key={d} value={d}>{d}</option>)}
                </optgroup>
                <optgroup label="Karnataka">
                  {KARNATAKA_DISTRICTS.map(d => <option key={d} value={d}>{d}</option>)}
                </optgroup>
              </select>
            </div>

            {/* Pincode */}
            <div>
              <label className="text-sm font-medium mb-1 block">Pincode</label>
              <input
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                maxLength={6}
                value={profile.pincode || ""}
                onChange={e => update("pincode", e.target.value.replace(/\D/g, ""))}
                placeholder="Enter pincode"
                className="w-full px-4 py-3 rounded-xl border border-input bg-muted/50 text-sm focus:outline-none focus:ring-2 focus:ring-ring/30"
              />
            </div>

            {/* Crops Growing */}
            <div>
              <label className="text-sm font-medium mb-1 block">Crops Growing</label>
              <div className="grid grid-cols-2 gap-2">
                {CROP_OPTIONS.map(crop => {
                  const selected = (profile.crops || []).includes(crop);
                  return (
                    <button
                      key={crop}
                      type="button"
                      onClick={() => toggleCrop(crop)}
                      className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border text-sm transition-colors text-left ${
                        selected
                          ? "border-primary bg-primary/10 text-primary font-medium"
                          : "border-input bg-muted/50 text-foreground hover:bg-muted"
                      }`}
                    >
                      <span className={`h-4 w-4 rounded flex items-center justify-center border ${
                        selected ? "bg-primary border-primary" : "border-muted-foreground/40"
                      }`}>
                        {selected && <Check className="h-3 w-3 text-primary-foreground" />}
                      </span>
                      {crop}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <button onClick={handleSave} className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-medium text-sm flex items-center justify-center gap-2 hover:opacity-90 transition-opacity">
            <Save className="h-4 w-4" /> Save Profile
          </button>
        </div>
      </div>
    </div>
  );
}
