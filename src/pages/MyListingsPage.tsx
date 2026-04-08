import { useState, useEffect } from "react";
import { Sprout, MapPin } from "lucide-react";
import { getListings, type Listing } from "@/lib/storage";
import { Link } from "react-router-dom";

export default function MyListingsPage() {
  const [listings, setListings] = useState<Listing[]>([]);

useEffect(() => {
  getListings().then(setListings);
}, []);

  return (
    <div className="flex flex-col h-full">
      <header className="px-4 md:px-6 py-3 border-b border-border bg-background/80 backdrop-blur-sm">
        <div className="flex items-center gap-2 pl-10 md:pl-0">
          <Sprout className="h-5 w-5 text-primary" />
          <h1 className="text-lg font-semibold">My Listings</h1>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto px-4 md:px-6 py-6">
        <div className="max-w-lg mx-auto space-y-3">
          {listings.length === 0 ? (
            <div className="text-center py-16 text-muted-foreground">
              <p className="text-sm">You haven't posted any listings yet.</p>
              <Link to="/add-listing" className="text-primary text-sm mt-2 inline-block">Create your first listing →</Link>
            </div>
          ) : (
            listings.map(l => (
              <Link key={l.id} to={`/listings/${l.id}`} className="block p-4 rounded-2xl bg-card border border-border hover:border-primary/30 transition-colors">
                <h3 className="font-semibold">{l.title}</h3>
                <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1"><MapPin className="h-3 w-3" /> {l.location}</p>
                <div className="flex gap-4 mt-2 text-sm text-muted-foreground">
                  <span>{l.acres} acres</span>
                  <span className="font-semibold text-foreground">₹{l.price.toLocaleString()}</span>
                </div>
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
