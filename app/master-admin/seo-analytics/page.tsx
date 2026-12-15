"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  BarChart3,
  Search,
  Globe,
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
  MapPin,
  FileText,
  ArrowRight,
  Activity,
} from "lucide-react";

interface WindowStats {
  totalEnquiries: number;
  rentalEnquiries: number;
  corporateEnquiries: number;
  contactEnquiries: number;
  qualifiedLeads: number;
  confirmedBookings: number;
  conversionRate: number;
}

interface AnalyticsPayload {
  integrations: {
    ga4MeasurementConfigured: boolean;
    gtmConfigured: boolean;
    gscVerificationConfigured: boolean;
    ga4ReportingApiConnected: boolean;
    gscReportingApiConnected: boolean;
  };
  firstPartyCrm: {
    weekly: WindowStats;
    monthly: WindowStats;
    ninetyDays: WindowStats;
    serviceBreakdown: { service: string; count: number }[];
    locationBreakdown: { location: string; count: number }[];
  };
}

export default function MasterSeoAnalyticsPage() {
  const [data, setData] = useState<AnalyticsPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [activePeriod, setActivePeriod] = useState<"weekly" | "monthly" | "ninetyDays">("monthly");

  useEffect(() => {
    fetch("/api/admin/seo-analytics")
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (json) setData(json);
      })
      .catch((err) => console.error("SEO analytics fetch error:", err))
      .finally(() => setLoading(false));
  }, []);

  const currentStats: WindowStats | null = data ? data.firstPartyCrm[activePeriod] : null;
  const intg = data?.integrations;

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-amber-500/20 pb-6">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-slate-50 flex items-center gap-2">
            <BarChart3 className="w-7 h-7 text-amber-400" />
            <span>SEO Analytics &amp; Organic Lead Tracking</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Separates Google Search Console (search visibility), Google Analytics 4 (traffic &amp; events), and live PostgreSQL CRM conversions.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-surface border border-border rounded-xl p-1 text-xs font-bold">
          {(
            [
              { key: "weekly", label: "Weekly (7d)" },
              { key: "monthly", label: "Monthly (30d)" },
              { key: "ninetyDays", label: "90-Day" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActivePeriod(tab.key)}
              className={`px-3 py-1.5 rounded-lg transition-colors ${
                activePeriod === tab.key
                  ? "bg-amber-500 text-slate-950 font-black"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Integration Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-surface/80 border border-border rounded-2xl p-5 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase text-slate-400">Google Search Console</span>
            {intg?.gscReportingApiConnected ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            ) : (
              <AlertTriangle className="w-4 h-4 text-amber-400" />
            )}
          </div>
          <div className="text-sm font-black text-slate-100">
            {intg?.gscReportingApiConnected
              ? "API Connected"
              : intg?.gscVerificationConfigured
              ? "Meta Verified (API Not Connected)"
              : "Not Connected — Setup Required"}
          </div>
          <p className="text-[11px] text-slate-400">
            Requires <code>NEXT_PUBLIC_GSC_VERIFICATION</code>, <code>GSC_SITE_URL</code> &amp; Service Account env vars.
          </p>
        </div>

        <div className="bg-surface/80 border border-border rounded-2xl p-5 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase text-slate-400">Google Analytics 4 &amp; GTM</span>
            {intg?.ga4MeasurementConfigured || intg?.gtmConfigured ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            ) : (
              <AlertTriangle className="w-4 h-4 text-amber-400" />
            )}
          </div>
          <div className="text-sm font-black text-slate-100">
            {intg?.ga4ReportingApiConnected
              ? "Tracking + Reporting API Active"
              : intg?.ga4MeasurementConfigured || intg?.gtmConfigured
              ? "Event Tracking Active (Reporting API Pending)"
              : "Not Connected — Setup Required"}
          </div>
          <p className="text-[11px] text-slate-400">
            Requires <code>NEXT_PUBLIC_GA_MEASUREMENT_ID</code> / <code>NEXT_PUBLIC_GTM_ID</code> &amp; <code>GA4_PROPERTY_ID</code>.
          </p>
        </div>

        <div className="bg-surface/80 border border-emerald-500/30 rounded-2xl p-5 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase text-emerald-400">First-Party PostgreSQL CRM</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-sm font-black text-slate-100">Live Database Connected</div>
          <p className="text-[11px] text-slate-400">
            Real-time counts from RentalLead, CorporateLead, ContactLead &amp; Booking tables.
          </p>
        </div>
      </div>

      {/* SECTION 1: First-Party Lead & Booking Conversions (LIVE DB) */}
      <div className="bg-surface/80 border border-border rounded-2xl p-6 space-y-5">
        <div className="flex items-center justify-between border-b border-border pb-3">
          <h2 className="text-lg font-bold text-slate-50 flex items-center gap-2">
            <Activity className="w-5 h-5 text-emerald-400" />
            <span>First-Party Enquiries &amp; Booking Conversions (Live Database)</span>
          </h2>
          <span className="text-[11px] font-mono text-emerald-400 uppercase">Source: PostgreSQL</span>
        </div>

        {loading || !currentStats ? (
          <div className="text-xs text-slate-400 py-6">Loading database conversion metrics...</div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-background border border-border rounded-xl p-4">
              <div className="text-[11px] text-slate-400 uppercase font-bold">Total Enquiries</div>
              <div className="text-3xl font-black text-slate-50 mt-1">{currentStats.totalEnquiries}</div>
              <div className="text-[11px] text-slate-400 mt-1">
                Rental: {currentStats.rentalEnquiries} &bull; Corp: {currentStats.corporateEnquiries} &bull; Contact: {currentStats.contactEnquiries}
              </div>
            </div>

            <div className="bg-background border border-border rounded-xl p-4">
              <div className="text-[11px] text-slate-400 uppercase font-bold">Qualified Leads</div>
              <div className="text-3xl font-black text-amber-400 mt-1">{currentStats.qualifiedLeads}</div>
              <div className="text-[11px] text-slate-400 mt-1">Status: Qualified / Converted / Dispatched</div>
            </div>

            <div className="bg-background border border-border rounded-xl p-4">
              <div className="text-[11px] text-slate-400 uppercase font-bold">Booking Conversions</div>
              <div className="text-3xl font-black text-emerald-400 mt-1">{currentStats.confirmedBookings}</div>
              <div className="text-[11px] text-slate-400 mt-1">Confirmed / Assigned / Completed</div>
            </div>

            <div className="bg-background border border-border rounded-xl p-4">
              <div className="text-[11px] text-slate-400 uppercase font-bold">Lead-to-Booking Rate</div>
              <div className="text-3xl font-black text-blue-400 mt-1">{currentStats.conversionRate}%</div>
              <div className="text-[11px] text-slate-400 mt-1">Confirmed Bookings / Total Enquiries</div>
            </div>
          </div>
        )}

        {data && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-2">
            <div className="bg-background/70 border border-border rounded-xl p-4 space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400">
                Service-Wise Enquiry Breakdown (90 Days)
              </h3>
              {data.firstPartyCrm.serviceBreakdown.length === 0 ? (
                <p className="text-xs text-slate-400">No enquiries recorded in the last 90 days.</p>
              ) : (
                <ul className="space-y-2 text-xs">
                  {data.firstPartyCrm.serviceBreakdown.map((item) => (
                    <li key={item.service} className="flex justify-between border-b border-border/50 pb-1.5">
                      <span className="text-slate-200">{item.service}</span>
                      <span className="font-mono font-bold text-amber-400">{item.count}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="bg-background/70 border border-border rounded-xl p-4 space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" />
                <span>Location-Wise Enquiry Breakdown (90 Days)</span>
              </h3>
              {data.firstPartyCrm.locationBreakdown.length === 0 ? (
                <p className="text-xs text-slate-400">No location-tagged enquiries in the last 90 days.</p>
              ) : (
                <ul className="space-y-2 text-xs">
                  {data.firstPartyCrm.locationBreakdown.map((item) => (
                    <li key={item.location} className="flex justify-between border-b border-border/50 pb-1.5">
                      <span className="text-slate-200">{item.location}</span>
                      <span className="font-mono font-bold text-emerald-400">{item.count}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}
      </div>

      {/* SECTION 2: Google Search Console & GA4 Data (Honest Unconnected State) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-surface/80 border border-border rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-border pb-3">
            <h2 className="text-base font-bold text-slate-50 flex items-center gap-2">
              <Search className="w-4 h-4 text-blue-400" />
              <span>Google Search Console Metrics</span>
            </h2>
            <span className="text-[10px] font-mono text-amber-400 uppercase">Source: GSC API</span>
          </div>
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-3 bg-background rounded-xl border border-border">
              <div className="text-slate-400">Search Impressions</div>
              <div className="text-base font-bold text-slate-300 mt-1">Not Connected</div>
            </div>
            <div className="p-3 bg-background rounded-xl border border-border">
              <div className="text-slate-400">Search Clicks</div>
              <div className="text-base font-bold text-slate-300 mt-1">Not Connected</div>
            </div>
            <div className="p-3 bg-background rounded-xl border border-border">
              <div className="text-slate-400">Average Position</div>
              <div className="text-base font-bold text-slate-300 mt-1">Not Connected</div>
            </div>
            <div className="p-3 bg-background rounded-xl border border-border">
              <div className="text-slate-400">Average CTR</div>
              <div className="text-base font-bold text-slate-300 mt-1">Not Connected</div>
            </div>
          </div>
          <div className="text-xs text-slate-400 space-y-1">
            <div className="font-bold text-slate-200">Top Queries / Top Pages / Gainers &amp; Losers:</div>
            <p>
              Connect <code>GSC_SITE_URL</code>, <code>GOOGLE_SERVICE_ACCOUNT_EMAIL</code>, and <code>GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY</code> in environment variables to populate verified Search Console query and page trends.
            </p>
          </div>
        </div>

        <div className="bg-surface/80 border border-border rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-border pb-3">
            <h2 className="text-base font-bold text-slate-50 flex items-center gap-2">
              <Globe className="w-4 h-4 text-purple-400" />
              <span>Google Analytics 4 (Organic Traffic)</span>
            </h2>
            <span className="text-[10px] font-mono text-amber-400 uppercase">Source: GA4 Data API</span>
          </div>
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-3 bg-background rounded-xl border border-border">
              <div className="text-slate-400">Organic Sessions</div>
              <div className="text-base font-bold text-slate-300 mt-1">Not Connected</div>
            </div>
            <div className="p-3 bg-background rounded-xl border border-border">
              <div className="text-slate-400">Organic Users</div>
              <div className="text-base font-bold text-slate-300 mt-1">Not Connected</div>
            </div>
            <div className="p-3 bg-background rounded-xl border border-border">
              <div className="text-slate-400">Organic Conversion Rate</div>
              <div className="text-base font-bold text-slate-300 mt-1">Not Connected</div>
            </div>
            <div className="p-3 bg-background rounded-xl border border-border">
              <div className="text-slate-400">Tracked Conversion Events</div>
              <div className="text-base font-bold text-emerald-400 mt-1">10 Events Wired</div>
            </div>
          </div>
          <div className="text-xs text-slate-400 space-y-1">
            <div className="font-bold text-slate-200">Active PII-Free Client Events Ready for GA4/GTM:</div>
            <p className="font-mono text-[11px] text-slate-300">
              form_submission, booking_form_submit, corporate_quote_request, rental_enquiry_submit, tour_enquiry_submit, contact_form_submit, whatsapp_click, phone_click, email_click, booking_confirmed
            </p>
          </div>
        </div>
      </div>

      {/* SECTION 3: Technical Issues & Content Recommendations */}
      <div className="bg-surface/80 border border-border rounded-2xl p-6 space-y-4">
        <h2 className="text-base font-bold text-slate-50 flex items-center gap-2 border-b border-border pb-3">
          <TrendingUp className="w-4 h-4 text-amber-400" />
          <span>Technical &amp; Content Action Recommendations</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-4 bg-background rounded-xl border border-border space-y-2">
            <div className="font-bold text-amber-400 uppercase tracking-wider">Remaining Technical Priorities</div>
            <ul className="list-disc pl-4 space-y-1.5 text-slate-300">
              <li>Add <code>NEXT_PUBLIC_GA_MEASUREMENT_ID</code>, <code>NEXT_PUBLIC_GTM_ID</code>, and <code>NEXT_PUBLIC_GSC_VERIFICATION</code> to Vercel env vars.</li>
              <li>Service images in <code>public/images/services/</code> converted to WebP (&lt;200 KB each).</li>
              <li>Submit <code>https://www.temptravel.co.in/sitemap.xml</code> in Google Search Console after deployment.</li>
            </ul>
          </div>
          <div className="p-4 bg-background rounded-xl border border-border space-y-2">
            <div className="font-bold text-emerald-400 uppercase tracking-wider">Content &amp; Coverage Priorities</div>
            <ul className="list-disc pl-4 space-y-1.5 text-slate-300">
              <li>Review and approve pending PAN-India partner locations in <Link href="/master-admin/locations" className="text-amber-400 underline">Locations SEO</Link>.</li>
              <li>Begin publishing Week 1–6 commercial articles from the <Link href="/master-admin/blog" className="text-amber-400 underline">90-Day Editorial Calendar</Link> (2/week).</li>
              <li>ISO certification is currently in process (no active ISO badge shown); reconcile historical client/trip counts with owner records.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
