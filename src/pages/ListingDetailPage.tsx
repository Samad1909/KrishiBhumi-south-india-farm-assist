// ListingDetailPage.tsx

import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { Sprout, ArrowLeft, MapPin } from "lucide-react";
import { getListingById, type Listing } from "@/lib/storage";

export default function ListingDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [listing, setListing] = useState<Listing | null>(null);

  useEffect(() => {
    if (id) {
      getListingById(id).then((data) => {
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
    <div className="flex flex-col min-h-screen bg-background">
      {/* Header */}
      <header className="flex items-center gap-2 px-4 py-4 border-b border-border">
        <button
          onClick={() => navigate(-1)}
          className="p-1 text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>

        <Sprout className="h-5 w-5 text-primary" />
        <h1 className="text-lg font-semibold">Listing Details</h1>
      </header>

      {/* Body */}
      <div className="flex-1 overflow-y-auto px-5 py-6">
        <div className="max-w-md mx-auto">

          {/* Main Image */}
          {images.length > 0 && (
            <div className="rounded-3xl overflow-hidden border border-border mb-6">
              <img
                src={images[0]}
                alt={listing.title}
                className="w-full h-72 object-cover"
              />
            </div>
          )}

          {/* Title */}
          <h2
            className="text-4xl font-bold leading-tight mb-4 text-left"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {listing.title}
          </h2>

          {/* Location */}
          <div className="flex items-center gap-2 text-muted-foreground text-lg mb-6">
            <MapPin className="h-5 w-5" />
            <span>{listing.location}</span>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 gap-3 mb-5">

            {/* Acres */}
            <div className="rounded-3xl border border-border p-4 bg-card text-left">
              <p className="text-sm text-muted-foreground mb-2">Acres</p>
              <p className="text-3xl font-bold">{listing.acres}</p>
            </div>

            {/* Price */}
            <div className="rounded-3xl border border-border p-4 bg-card text-left">
              <p className="text-sm text-muted-foreground mb-2">Price</p>
              <p className="text-3xl font-bold">
                ₹{Number(listing.price).toLocaleString()}
              </p>
            </div>

            {/* Crop Yield */}
            {listing.yieldAmount && (
              <div className="rounded-2xl border border-border p-4 bg-card text-left">
                <p className="text-sm text-muted-foreground mb-2">
                  Crop Yield
                </p>
                <p className="text-2xl font-bold leading-none">
                  {listing.yieldAmount}
                </p>
                <p className="text-lg text-muted-foreground mt-1">
                  {listing.yieldUnit}
                </p>
              </div>
            )}

            {/* Seller Contact */}
            {listing.phone && (
              <div className="rounded-3xl border border-border p-4 bg-card text-left">
                <p className="text-sm text-muted-foreground mb-2">
                  Seller Contact
                </p>
                <p className="text-3xl font-bold text-green-600 break-words">
                  {listing.phone}
                </p>
              </div>
            )}
          </div>

          {/* Type Badge */}
          <span
            className={`inline-block text-base px-5 py-2 rounded-full font-medium ${
              listing.type === "sale"
                ? "bg-primary/10 text-primary"
                : "bg-amber-100 text-amber-700"
            }`}
          >
            {listing.type === "sale" ? "For Sale" : "For Lease"}
          </span>

        </div>
      </div>
    </div>
  );
}