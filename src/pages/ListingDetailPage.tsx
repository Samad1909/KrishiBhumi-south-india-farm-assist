import { useParams, useNavigate } from "react-router-dom";
import { Sprout, ArrowLeft, MapPin } from "lucide-react";
import { getListingById } from "@/lib/storage";

export default function ListingDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const listing = getListingById(id || "");

  if (!listing) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
        <p>Listing not found</p>
        <button onClick={() => navigate("/listings")} className="mt-3 text-primary text-sm">Back to listings</button>
      </div>
    );
  }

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
