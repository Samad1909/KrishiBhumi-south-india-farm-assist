import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { Sprout, ArrowLeft, MapPin, ImageIcon } from "lucide-react";
import { getListingById, type Listing } from "@/lib/storage";

export default function ListingDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [listing, setListing] = useState<Listing | null>(null);

useEffect(() => {
  if (id) {
    getListingById(id).then(data => {
      if (data) setListing(data);
    });
  }
}, [id]);

if (!listing) {
  return (
    <div className="flex items-center justify-center h-full text-muted-foreground">
      Loading listing...
    </div>
  );
}

  const images = listing.imagePaths || [];

  return (
    <div className="flex flex-col h-full">
      <header className="flex items-center gap-2 px-4 md:px-6 py-3 border-b border-border bg-background/80 backdrop-blur-sm">
        <button onClick={() => navigate(-1)} className="p-2 pl-10 md:pl-0 text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-5 w-5" />
        </button>
        <Sprout className="h-5 w-5 text-primary" />
        <h1 className="text-lg font-semibold">Listing Details</h1>
      </header>

      <div className="flex-1 overflow-y-auto px-4 md:px-6 py-6">
        <div className="max-w-lg mx-auto space-y-4">
          {/* Image Gallery */}
          {images.length > 0 && (
            <div className="grid grid-cols-2 gap-2">
              {images.map((img, i) => (
                <div key={i} className={`rounded-2xl overflow-hidden border border-border ${i === 0 && images.length > 1 ? "col-span-2 aspect-video" : "aspect-square"}`}>
                  <img src={img} alt={`${listing.title} ${i + 1}`} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          )}

          <h2 className="text-2xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>{listing.title}</h2>
          <p className="text-muted-foreground flex items-center gap-1"><MapPin className="h-4 w-4" /> {listing.location}</p>

          <div className="grid grid-cols-2 gap-3">
            <div className="p-4 rounded-2xl bg-card border border-border">
              <p className="text-xs text-muted-foreground">Acres</p>
              <p className="text-xl font-bold">{listing.acres}</p>
            </div>
            <div className="p-4 rounded-2xl bg-card border border-border">
              <p className="text-xs text-muted-foreground">Price</p>
              <p className="text-xl font-bold">₹{listing.price.toLocaleString()}</p>
            </div>
          </div>

          <span className={`inline-block text-sm px-3 py-1.5 rounded-full font-medium ${listing.type === 'sale' ? 'bg-primary/10 text-primary' : 'bg-accent/10 text-accent'}`}>
            {listing.type === 'sale' ? 'For Sale' : 'For Lease'}
          </span>
        </div>
      </div>
    </div>
  );
}
