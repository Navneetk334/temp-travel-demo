"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  MapPin,
  Plus,
  Edit2,
  Eye,
  Save,
  X,
  ExternalLink,
  Trash2,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";
import Portal from "@/components/shared/portal";
import {
  DEFAULT_LOCATIONS,
  LocationSeoPage,
  CoverageStatus,
  COVERAGE_LABELS,
  isLocationIndexable,
} from "@/lib/locations-data";
import { DEFAULT_SERVICE_PAGES } from "@/lib/service-pages";

const EMPTY_LOCATION: LocationSeoPage = {
  slug: "",
  city: "",
  state: "",
  region: "North India",
  airports: [],
  businessDistricts: [],
  nearbyAreas: [],
  popularPickupDrop: [],
  intercityRoutes: [],
  availableVehicleCategories: ["Compact & Executive Sedans", "SUVs (Ertiga, Innova Crysta)"],
  supportedServices: ["corporate-car-rental", "airport-transfers", "local-car-rentals"],
  approvedServiceCombos: [],
  coverageStatus: "ON_REQUEST",
  availabilityNotes: "",
  seoTitle: "",
  metaDescription: "",
  h1: "",
  uniqueContent: "",
  localTransportRequirements: "",
  faqs: [],
  heroImage: "/images/hero-cover.png",
  heroImageAlt: "",
  relatedLocationSlugs: [],
  relatedTourSlugs: ["domestic-tour-packages"],
  published: false,
  noIndex: true,
};

export default function MasterLocationsPage() {
  const [locations, setLocations] = useState<LocationSeoPage[]>(DEFAULT_LOCATIONS);
  const [editing, setEditing] = useState<LocationSeoPage | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [previewLoc, setPreviewLoc] = useState<LocationSeoPage | null>(null);
  const [saving, setSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState("");

  useEffect(() => {
    fetch("/api/admin/locations")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.locations && Array.isArray(data.locations) && data.locations.length > 0) {
          setLocations(data.locations);
        }
      })
      .catch((err) => console.error("Failed to load locations:", err));
  }, []);

  const persistLocations = async (nextList: LocationSeoPage[]) => {
    setSaving(true);
    setSaveMsg("");
    try {
      const res = await fetch("/api/admin/locations", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ locations: nextList }),
      });
      if (res.ok) {
        setLocations(nextList);
        setSaveMsg("Locations saved & sitemap revalidated!");
        setTimeout(() => {
          setSaveMsg("");
          setEditing(null);
        }, 1100);
      } else {
        setSaveMsg("Failed to save location changes.");
      }
    } catch (e) {
      console.error(e);
      setSaveMsg("Error saving locations.");
    } finally {
      setSaving(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    const normalizedSlug = editing.slug
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9-]+/g, "-")
      .replace(/^-|-$/g, "");
    if (!normalizedSlug) return;

    const cleanLoc: LocationSeoPage = { ...editing, slug: normalizedSlug };
    const exists = locations.some((l) => l.slug === normalizedSlug);
    const nextList = exists
      ? locations.map((l) => (l.slug === normalizedSlug ? cleanLoc : l))
      : [...locations, cleanLoc];

    await persistLocations(nextList);
  };

  const toggleService = (slug: string, field: "supportedServices" | "approvedServiceCombos") => {
    if (!editing) return;
    const list = editing[field] || [];
    const next = list.includes(slug) ? list.filter((s) => s !== slug) : [...list, slug];
    setEditing({ ...editing, [field]: next });
  };

  const splitLines = (val: string) =>
    val
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-amber-500/20 pb-6">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-slate-50 flex items-center gap-2">
            <MapPin className="w-7 h-7 text-amber-400" />
            <span>PAN-India Location SEO Manager</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Manage verified operational hubs, partner cities, supported services, coverage statuses, FAQs, and SEO indexing safeguards.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/locations"
            target="_blank"
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-surface border border-border rounded-xl text-xs font-bold text-slate-200 hover:text-amber-400"
          >
            <span>View Directory</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
          <button
            type="button"
            onClick={() => {
              setIsNew(true);
              setEditing({ ...EMPTY_LOCATION });
            }}
            className="inline-flex items-center gap-1.5 bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider"
          >
            <Plus className="w-4 h-4" />
            <span>Add Location</span>
          </button>
        </div>
      </div>

      {/* Safeguard Info Banner */}
      <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-4 flex items-start gap-3 text-xs text-amber-200">
        <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
        <div>
          <strong>SEO Safeguard Active:</strong> Only locations marked <strong>Published</strong>, <strong>INDEX</strong>, not <strong>Not Currently Served</strong>, and having at least 80 characters of unique content are included in <code>/sitemap.xml</code> and indexed by search engines. Partner/On-Request cities start as drafts until business approval.
        </div>
      </div>

      {/* Locations Table */}
      <div className="bg-surface/80 backdrop-blur-xl border border-border rounded-2xl p-6 shadow-2xl overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-border text-[10px] font-black uppercase tracking-wider text-slate-400">
              <th className="py-3 px-3">City / State</th>
              <th className="py-3 px-3">Slug</th>
              <th className="py-3 px-3">Coverage Status</th>
              <th className="py-3 px-3">Services / Combos</th>
              <th className="py-3 px-3">Published</th>
              <th className="py-3 px-3">Indexing</th>
              <th className="py-3 px-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {locations.map((loc) => {
              const indexable = isLocationIndexable(loc);
              return (
                <tr key={loc.slug} className="hover:bg-white/[0.02]">
                  <td className="py-3.5 px-3">
                    <div className="font-bold text-slate-100">{loc.city}</div>
                    <div className="text-[11px] text-slate-400">{loc.state} &bull; {loc.region}</div>
                  </td>
                  <td className="py-3.5 px-3 font-mono text-amber-400">/locations/{loc.slug}</td>
                  <td className="py-3.5 px-3">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-white/5 border border-border text-slate-200">
                      {COVERAGE_LABELS[loc.coverageStatus]}
                    </span>
                  </td>
                  <td className="py-3.5 px-3 text-slate-300">
                    {loc.supportedServices.length} Services / {loc.approvedServiceCombos.length} Combos
                  </td>
                  <td className="py-3.5 px-3">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${loc.published ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30" : "bg-slate-500/10 text-slate-400 border-slate-500/30"}`}>
                      {loc.published ? "PUBLISHED" : "DRAFT"}
                    </span>
                  </td>
                  <td className="py-3.5 px-3">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${indexable ? "bg-blue-500/10 text-blue-400 border-blue-500/30" : "bg-rose-500/10 text-rose-400 border-rose-500/30"}`}>
                      {indexable ? "INDEXABLE" : "NOINDEX"}
                    </span>
                  </td>
                  <td className="py-3.5 px-3 text-right space-x-2">
                    <button
                      type="button"
                      onClick={() => setPreviewLoc(loc)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-background border border-border rounded-lg text-slate-300 hover:text-white"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Preview</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setIsNew(false);
                        setEditing({ ...loc, faqs: loc.faqs.map((f) => ({ ...f })) });
                      }}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-amber-500/10 border border-amber-500/30 text-amber-400 rounded-lg font-bold"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>
                    {loc.published && (
                      <Link
                        href={`/locations/${loc.slug}`}
                        target="_blank"
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-lg font-bold"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </Link>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Edit / Create Modal */}
      {editing && (
        <Portal>
          <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
            <div className="bg-surface border border-border rounded-2xl w-full max-w-4xl p-6 space-y-5 relative shadow-2xl my-8 max-h-[90vh] overflow-y-auto">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="absolute top-4 right-4 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>

              <h2 className="text-xl font-bold text-slate-50">
                {isNew ? "Create New Location" : `Edit Location: ${editing.city}`}
              </h2>

              <form onSubmit={handleSave} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                  <div className="space-y-1">
                    <label className="text-slate-400 font-bold">City *</label>
                    <input
                      type="text"
                      required
                      value={editing.city}
                      onChange={(e) => setEditing({ ...editing, city: e.target.value })}
                      className="w-full bg-background border border-border rounded-xl px-3 py-2 text-slate-100"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-slate-400 font-bold">State *</label>
                    <input
                      type="text"
                      required
                      value={editing.state}
                      onChange={(e) => setEditing({ ...editing, state: e.target.value })}
                      className="w-full bg-background border border-border rounded-xl px-3 py-2 text-slate-100"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-slate-400 font-bold">Region</label>
                    <select
                      value={editing.region}
                      onChange={(e) => setEditing({ ...editing, region: e.target.value as any })}
                      className="w-full bg-background border border-border rounded-xl px-3 py-2 text-slate-100"
                    >
                      <option value="North India">North India</option>
                      <option value="West India">West India</option>
                      <option value="South India">South India</option>
                      <option value="East & Central India">East &amp; Central India</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-slate-400 font-bold">Slug *</label>
                    <input
                      type="text"
                      required
                      readOnly={!isNew}
                      value={editing.slug}
                      onChange={(e) => setEditing({ ...editing, slug: e.target.value })}
                      placeholder="e.g. gurugram"
                      className="w-full bg-background border border-border rounded-xl px-3 py-2 text-slate-100 font-mono"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-slate-400 font-bold">Coverage Status *</label>
                    <select
                      value={editing.coverageStatus}
                      onChange={(e) =>
                        setEditing({ ...editing, coverageStatus: e.target.value as CoverageStatus })
                      }
                      className="w-full bg-background border border-border rounded-xl px-3 py-2 text-slate-100"
                    >
                      <option value="DIRECT_OPERATIONAL">Direct Operational Coverage</option>
                      <option value="VERIFIED_PARTNER">Verified Partner Coverage</option>
                      <option value="ON_REQUEST">On-Request Availability</option>
                      <option value="NOT_SERVED">Not Currently Served</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-slate-400 font-bold">Availability &amp; Limitations Note</label>
                    <input
                      type="text"
                      value={editing.availabilityNotes}
                      onChange={(e) => setEditing({ ...editing, availabilityNotes: e.target.value })}
                      className="w-full bg-background border border-border rounded-xl px-3 py-2 text-slate-100"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-slate-400 font-bold">SEO Title *</label>
                    <input
                      type="text"
                      required
                      value={editing.seoTitle}
                      onChange={(e) => setEditing({ ...editing, seoTitle: e.target.value })}
                      className="w-full bg-background border border-border rounded-xl px-3 py-2 text-slate-100"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-slate-400 font-bold">H1 Heading *</label>
                    <input
                      type="text"
                      required
                      value={editing.h1}
                      onChange={(e) => setEditing({ ...editing, h1: e.target.value })}
                      className="w-full bg-background border border-border rounded-xl px-3 py-2 text-slate-100"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-slate-400 font-bold">Meta Description *</label>
                  <textarea
                    rows={2}
                    required
                    value={editing.metaDescription}
                    onChange={(e) => setEditing({ ...editing, metaDescription: e.target.value })}
                    className="w-full bg-background border border-border rounded-xl px-3 py-2 text-slate-100"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-slate-400 font-bold">Unique Location Content * (min 80 chars to index)</label>
                  <textarea
                    rows={3}
                    required
                    value={editing.uniqueContent}
                    onChange={(e) => setEditing({ ...editing, uniqueContent: e.target.value })}
                    className="w-full bg-background border border-border rounded-xl px-3 py-2 text-slate-100"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-slate-400 font-bold">Airports (one per line)</label>
                    <textarea
                      rows={2}
                      value={editing.airports.join("\n")}
                      onChange={(e) => setEditing({ ...editing, airports: splitLines(e.target.value) })}
                      className="w-full bg-background border border-border rounded-xl px-3 py-2 text-slate-100"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-slate-400 font-bold">Business Districts (one per line)</label>
                    <textarea
                      rows={2}
                      value={editing.businessDistricts.join("\n")}
                      onChange={(e) =>
                        setEditing({ ...editing, businessDistricts: splitLines(e.target.value) })
                      }
                      className="w-full bg-background border border-border rounded-xl px-3 py-2 text-slate-100"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-slate-400 font-bold">Popular Pickup/Drop &amp; Nearby Areas (one per line)</label>
                    <textarea
                      rows={2}
                      value={editing.popularPickupDrop.join("\n")}
                      onChange={(e) =>
                        setEditing({ ...editing, popularPickupDrop: splitLines(e.target.value) })
                      }
                      className="w-full bg-background border border-border rounded-xl px-3 py-2 text-slate-100"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-slate-400 font-bold">Intercity Routes (one per line)</label>
                    <textarea
                      rows={2}
                      value={editing.intercityRoutes.join("\n")}
                      onChange={(e) =>
                        setEditing({ ...editing, intercityRoutes: splitLines(e.target.value) })
                      }
                      className="w-full bg-background border border-border rounded-xl px-3 py-2 text-slate-100"
                    />
                  </div>
                </div>

                {/* Supported Services & Approved Combos */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-border pt-3">
                  <div className="space-y-2">
                    <span className="text-slate-300 font-bold uppercase tracking-wider text-[10px]">
                      Supported Services
                    </span>
                    <div className="max-h-36 overflow-y-auto space-y-1.5 bg-background p-3 rounded-xl border border-border">
                      {DEFAULT_SERVICE_PAGES.filter((s) => s.routePrefix === "/services").map((srv) => (
                        <label key={srv.slug} className="flex items-center gap-2 cursor-pointer text-slate-200">
                          <input
                            type="checkbox"
                            checked={editing.supportedServices.includes(srv.slug)}
                            onChange={() => toggleService(srv.slug, "supportedServices")}
                          />
                          <span>{srv.title}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <span className="text-slate-300 font-bold uppercase tracking-wider text-[10px]">
                      Approved /locations/{editing.slug || "city"}/[service] Combo Pages
                    </span>
                    <div className="max-h-36 overflow-y-auto space-y-1.5 bg-background p-3 rounded-xl border border-border">
                      {DEFAULT_SERVICE_PAGES.filter((s) => s.routePrefix === "/services").map((srv) => (
                        <label key={srv.slug} className="flex items-center gap-2 cursor-pointer text-slate-200">
                          <input
                            type="checkbox"
                            checked={editing.approvedServiceCombos.includes(srv.slug)}
                            onChange={() => toggleService(srv.slug, "approvedServiceCombos")}
                          />
                          <span>{srv.title}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Publish & Index Toggles */}
                <div className="flex flex-wrap gap-6 pt-1">
                  <label className="flex items-center gap-2 cursor-pointer text-slate-200 font-bold">
                    <input
                      type="checkbox"
                      checked={editing.published}
                      onChange={(e) => setEditing({ ...editing, published: e.target.checked })}
                    />
                    <span>Published (Live on Website)</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer text-slate-200 font-bold">
                    <input
                      type="checkbox"
                      checked={editing.noIndex}
                      onChange={(e) => setEditing({ ...editing, noIndex: e.target.checked })}
                    />
                    <span>NoIndex (Exclude from Google &amp; Sitemap)</span>
                  </label>
                </div>

                {/* FAQs */}
                <div className="space-y-2 border-t border-border pt-3">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-300 font-bold uppercase tracking-wider text-[10px]">Location FAQs</span>
                    <button
                      type="button"
                      onClick={() =>
                        setEditing({
                          ...editing,
                          faqs: [...editing.faqs, { question: "", answer: "" }],
                        })
                      }
                      className="text-amber-400 font-bold hover:underline inline-flex items-center gap-1"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add FAQ</span>
                    </button>
                  </div>
                  {editing.faqs.map((faq, idx) => (
                    <div key={idx} className="p-3 bg-background rounded-xl border border-border space-y-2">
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          placeholder="Question"
                          value={faq.question}
                          onChange={(e) => {
                            const next = [...editing.faqs];
                            next[idx] = { ...next[idx], question: e.target.value };
                            setEditing({ ...editing, faqs: next });
                          }}
                          className="flex-1 bg-surface border border-border rounded-lg px-2.5 py-1.5 text-slate-100"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setEditing({
                              ...editing,
                              faqs: editing.faqs.filter((_, i) => i !== idx),
                            })
                          }
                          className="text-rose-400 p-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <textarea
                        rows={2}
                        placeholder="Answer"
                        value={faq.answer}
                        onChange={(e) => {
                          const next = [...editing.faqs];
                          next[idx] = { ...next[idx], answer: e.target.value };
                          setEditing({ ...editing, faqs: next });
                        }}
                        className="w-full bg-surface border border-border rounded-lg px-2.5 py-1.5 text-slate-100"
                      />
                    </div>
                  ))}
                </div>

                {saveMsg && <div className="text-emerald-400 font-bold text-center">{saveMsg}</div>}

                <div className="pt-2 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setEditing(null)}
                    className="px-4 py-2 bg-background text-slate-400 hover:text-white rounded-xl"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="inline-flex items-center gap-1.5 px-5 py-2 bg-amber-500 text-slate-950 font-black rounded-xl uppercase"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>{saving ? "Saving..." : "Save Location"}</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </Portal>
      )}

      {/* Preview Modal */}
      {previewLoc && (
        <Portal>
          <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
            <div className="bg-surface border border-border rounded-2xl w-full max-w-2xl p-6 space-y-4 relative shadow-2xl">
              <button
                type="button"
                onClick={() => setPreviewLoc(null)}
                className="absolute top-4 right-4 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-2 text-xs text-amber-400 font-bold uppercase">
                <CheckCircle2 className="w-4 h-4" />
                <span>Location Preview ({COVERAGE_LABELS[previewLoc.coverageStatus]})</span>
              </div>
              <div className="p-4 bg-background rounded-xl border border-border space-y-1">
                <div className="text-xs text-emerald-400 font-mono">
                  https://www.temptravel.co.in/locations/{previewLoc.slug}
                </div>
                <div className="text-base font-bold text-blue-400">{previewLoc.seoTitle}</div>
                <div className="text-xs text-slate-400">{previewLoc.metaDescription}</div>
              </div>
              <h3 className="text-xl font-black text-slate-50">{previewLoc.h1}</h3>
              <p className="text-xs text-slate-300 leading-relaxed">{previewLoc.uniqueContent}</p>
              <div className="text-xs text-slate-400">
                <strong>Airports:</strong> {previewLoc.airports.join(", ") || "—"}
              </div>
              <div className="text-xs text-slate-400">
                <strong>Business Districts:</strong> {previewLoc.businessDistricts.join(", ") || "—"}
              </div>
              <div className="text-xs text-slate-400">
                <strong>Availability:</strong> {previewLoc.availabilityNotes}
              </div>
            </div>
          </div>
        </Portal>
      )}
    </div>
  );
}
