import { Sprout, Trash2 } from "lucide-react";
import { clearChatHistory } from "@/lib/storage";
import { toast } from "sonner";

export default function SettingsPage() {
  const clearAll = () => {
    clearChatHistory();
    localStorage.removeItem("disease_scans");
    localStorage.removeItem("listings");
    toast.success("All data cleared!");
  };

  return (
    <div className="flex flex-col h-full">
      <header className="px-4 md:px-6 py-3 border-b border-border bg-background/80 backdrop-blur-sm">
        <div className="flex items-center gap-2 pl-10 md:pl-0">
          <Sprout className="h-5 w-5 text-primary" />
          <h1 className="text-lg font-semibold">Settings</h1>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto px-4 md:px-6 py-6">
        <div className="max-w-lg mx-auto space-y-6">
          <div className="p-4 rounded-2xl bg-card border border-border">
            <h3 className="font-semibold mb-1">About</h3>
            <p className="text-sm text-muted-foreground">FarmAI Assistant v1.0 — Your AI-powered farming companion. All data stored locally on your device.</p>
          </div>

          <div className="p-4 rounded-2xl border border-destructive/30 bg-destructive/5">
            <h3 className="font-semibold mb-1">Danger Zone</h3>
            <p className="text-sm text-muted-foreground mb-3">Clear all locally stored data including chat history, scans, and listings.</p>
            <button onClick={clearAll} className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-destructive text-destructive-foreground text-sm font-medium hover:opacity-90 transition-opacity">
              <Trash2 className="h-4 w-4" /> Clear All Data
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
