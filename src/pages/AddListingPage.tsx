import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Sprout, ArrowLeft, Upload, X, ImageIcon } from "lucide-react";
import { addListing } from "@/lib/storage";

export default function AddListingPage() {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [form, setForm] = useState({ title: "", location: "", acres: "", price: "", type: "sale" as "sale" | "lease" });
  const [images, setImages] = useState<string[]>([]);

  const update = (key: string, value: string) => setForm(f => ({ ...f, [key]: value }));

  const handleFiles = (files: FileList | null) => {
    if (!files) return;
    Array.from(files).forEach(file => {
      if (!file.type.match(/^image\/(jpeg|jpg|png)$/)) return;
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") {
          setImages(prev => [...prev, reader.result as string]);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (index: number) => setImages(prev => prev.filter((_, i) => i !== index));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title || !form.location) return;
    addListing({
      title: form.title,
      location: form.location,
      acres: Number(form.acres) || 0,
      price: Number(form.price) || 0,
      type: form.type,
      imagePaths: images,
    });
    navigate("/listings");
  };

  return (
    <div className="flex flex-col h-full">
      <header className="flex items-center gap-2 px-4 md:px-6 py-3 border-b border-border bg-background/80 backdrop-blur-sm">
        <button onClick={() => navigate(-1)} className="p-2 pl-10 md:pl-0 text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-5 w-5" />
        </button>
        <Sprout className="h-5 w-5 text-primary" />
        <h1 className="text-lg font-semibold">Add Listing</h1>
      </header>

      <div className="flex-1 overflow-y-auto px-4 md:px-6 py-6">
        <form onSubmit={submit} className="max-w-lg mx-auto space-y-4">
          {[
            { key: "title", label: "Title", placeholder: "e.g. 5 Acre Farm near Pune", type: "text" },
            { key: "location", label: "Location", placeholder: "e.g. Pune, Maharashtra", type: "text" },
            { key: "acres", label: "Acres", placeholder: "e.g. 5", type: "number" },
            { key: "price", label: "Price (₹)", placeholder: "e.g. 500000", type: "number" },
          ].map(f => (
            <div key={f.key}>
              <label className="text-sm font-medium text-foreground mb-1 block">{f.label}</label>
              <input
                type={f.type}
                placeholder={f.placeholder}
                value={(form as any)[f.key]}
                onChange={e => update(f.key, e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-input bg-muted/50 text-sm focus:outline-none focus:ring-2 focus:ring-ring/30"
              />
            </div>
          ))}

          <div>
            <label className="text-sm font-medium text-foreground mb-1 block">Type</label>
            <div className="flex gap-2">
              {(["sale", "lease"] as const).map(t => (
                <button
                  key={t}
                  type="button"
                  onClick={() => update("type", t)}
                  className={`flex-1 py-2.5 rounded-xl text-sm font-medium border transition-colors ${
                    form.type === t ? "bg-primary text-primary-foreground border-primary" : "border-border hover:bg-muted"
                  }`}
                >
                  For {t.charAt(0).toUpperCase() + t.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Land Images */}
          <div>
            <label className="text-sm font-medium text-foreground mb-1 block">Land Images</label>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/jpg,image/png"
              multiple
              className="hidden"
              onChange={e => handleFiles(e.target.files)}
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              onDragOver={e => { e.preventDefault(); e.stopPropagation(); }}
              onDrop={e => { e.preventDefault(); e.stopPropagation(); handleFiles(e.dataTransfer.files); }}
              className="w-full flex flex-col items-center justify-center gap-2 px-4 py-8 rounded-xl border-2 border-dashed border-input bg-muted/30 text-muted-foreground hover:bg-muted/50 hover:border-primary/30 transition-colors cursor-pointer"
            >
              <Upload className="h-6 w-6" />
              <span className="text-sm font-medium">Upload Land Images</span>
              <span className="text-xs">JPG, JPEG, PNG supported</span>
            </button>
          </div>

          {/* Image Previews */}
          {images.length > 0 && (
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Uploaded Images</label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {images.map((img, i) => (
                  <div key={i} className="relative group rounded-xl overflow-hidden border border-border aspect-square bg-muted/30">
                    <img src={img} alt={`Land ${i + 1}`} className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => removeImage(i)}
                      className="absolute top-1.5 right-1.5 p-1 rounded-full bg-background/80 text-foreground hover:bg-destructive hover:text-destructive-foreground transition-colors"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          <button type="submit" className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-medium text-sm hover:opacity-90 transition-opacity">
            Post Listing
          </button>
        </form>
      </div>
    </div>
  );
}
