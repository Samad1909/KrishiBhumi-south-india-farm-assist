import { useState, useEffect } from "react";
import { Sprout, MapPin, Plus, Phone } from "lucide-react";
import { motion } from "framer-motion";
import { getListings, type Listing } from "@/lib/storage";
import { Link } from "react-router-dom";

export default function ListingsPage() {
  const [listings, setListings] = useState<Listing[]>([]);

  useEffect(() => {
    getListings().then(setListings);
  }, []);

  return (
    <div className="flex flex-col h-full">
      <header className="flex items-center justify-between px-4 md:px-6 py-3 border-b border-border bg-background/80 backdrop-blur-sm">
        <div className="flex items-center gap-2 pl-10 md:pl-0">
          <Sprout className="h-5 w-5 text-primary" />
          <h1 className="text-lg font-semibold">Land Listings</h1>
        </div>

        <Link
          to="/add-listing"
          className="flex items-center gap-1 px-3 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity"
        >
          <Plus className="h-4 w-4" />
          Add
        </Link>
      </header>

      <div className="flex-1 overflow-y-auto px-4 md:px-6 py-6">
        <div className="max-w-lg mx-auto space-y-3">
          {listings.length === 0 ? (
            <div className="text-center py-16 text-muted-foreground">
              <MapPin className="h-12 w-12 mx-auto mb-3 opacity-30" />
              <p className="text-sm">
                No listings yet. Be the first to add one!
              </p>
            </div>
          ) : (
            listings.map((l, i) => (
              <motion.div
                key={l._id || l.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Link
                  to={`/listings/${l._id || l.id}`}
                  className="block p-4 rounded-2xl bg-card border border-border hover:border-primary/30 transition-colors"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold">{l.title}</h3>

                      <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                        <MapPin className="h-3 w-3" /> {l.location}
                      </p>
                    </div>

                    <span
                      className={`text-xs px-2 py-1 rounded-full font-medium ${
                        l.type === "sale"
                          ? "bg-primary/10 text-primary"
                          : "bg-accent/10 text-accent"
                      }`}
                    >
                      {l.type === "sale" ? "For Sale" : "For Lease"}
                    </span>
                  </div>

                  <div className="flex gap-4 mt-3 text-sm text-muted-foreground">
                    <span>{l.acres} acres</span>

                    <span className="font-semibold text-foreground">
                      ₹{Number(l.price).toLocaleString()}
                    </span>
                  </div>

                  {/* Yield */}
                  {l.yieldAmount && (
                    <div className="text-sm text-muted-foreground mt-1">
                      Yield: {l.yieldAmount} {l.yieldUnit} / year
                    </div>
                  )}

                  {/* Phone */}
                  {l.phone && (
                    <div className="flex items-center gap-2 mt-2 text-sm text-primary">
                      <Phone className="h-4 w-4" />
                      {l.phone}
                    </div>
                  )}
                </Link>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}