import { useState, useRef } from "react";
import { Upload, Search, Sprout, AlertTriangle, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";
import { getDiseaseAnalysis } from "@/lib/ai-responses";
import { addDiseaseScan } from "@/lib/storage";

export default function DiseaseScanPage() {
  const [preview, setPreview] = useState<string | null>(null);
  const [result, setResult] = useState<{ prediction: string; confidence: number } | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => { setPreview(reader.result as string); setResult(null); };
    reader.readAsDataURL(file);
  };

  const analyze = async () => {
    if (!preview) return;
    setAnalyzing(true);
    await new Promise(r => setTimeout(r, 1500));
    const res = getDiseaseAnalysis();
    addDiseaseScan({ imagePath: "local", prediction: res.prediction, confidence: res.confidence, timestamp: new Date().toISOString() });
    setResult(res);
    setAnalyzing(false);
  };

  const isHealthy = result?.prediction.toLowerCase().includes("healthy");

  return (
    <div className="flex flex-col h-full">
      <header className="px-4 md:px-6 py-3 border-b border-border bg-background/80 backdrop-blur-sm">
        <div className="flex items-center gap-2 pl-10 md:pl-0">
          <Sprout className="h-5 w-5 text-primary" />
          <h1 className="text-lg font-semibold">Crop Disease Scan</h1>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto px-4 md:px-6 py-6">
        <div className="max-w-lg mx-auto space-y-6">
          <p className="text-muted-foreground text-sm">Upload a photo of your crop leaf to detect diseases.</p>

          <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleFile} />

          {!preview ? (
            <button
              onClick={() => fileRef.current?.click()}
              className="w-full h-48 border-2 border-dashed border-border rounded-2xl flex flex-col items-center justify-center gap-3 text-muted-foreground hover:border-primary/50 hover:text-primary transition-colors"
            >
              <Upload className="h-8 w-8" />
              <span className="text-sm font-medium">Tap to upload a leaf photo</span>
            </button>
          ) : (
            <div className="space-y-4">
              <img src={preview} alt="Crop leaf" className="w-full rounded-2xl object-cover max-h-64" />
              <div className="flex gap-2">
                <button onClick={() => { setPreview(null); setResult(null); }} className="flex-1 py-2.5 rounded-xl border border-border text-sm font-medium hover:bg-muted transition-colors">
                  Change Photo
                </button>
                <button
                  onClick={analyze}
                  disabled={analyzing}
                  className="flex-1 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-medium flex items-center justify-center gap-2 disabled:opacity-50 hover:opacity-90 transition-opacity"
                >
                  {analyzing ? (
                    <span className="animate-spin h-4 w-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full" />
                  ) : (
                    <Search className="h-4 w-4" />
                  )}
                  {analyzing ? "Analyzing..." : "Analyze"}
                </button>
              </div>
            </div>
          )}

          {result && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`p-5 rounded-2xl border ${isHealthy ? "border-primary/30 bg-primary/5" : "border-accent/30 bg-accent/5"}`}
            >
              <div className="flex items-start gap-3">
                {isHealthy ? (
                  <CheckCircle className="h-6 w-6 text-primary shrink-0 mt-0.5" />
                ) : (
                  <AlertTriangle className="h-6 w-6 text-accent shrink-0 mt-0.5" />
                )}
                <div>
                  <h3 className="font-semibold text-lg">{result.prediction}</h3>
                  <p className="text-muted-foreground text-sm mt-1">Confidence: {result.confidence}%</p>
                  {!isHealthy && (
                    <p className="text-sm mt-3 text-foreground/80">
                      Consider consulting your local agricultural extension officer for treatment options.
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
