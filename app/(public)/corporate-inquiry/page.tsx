"use client";

import React, { useState } from "react";
import { Building2, User, Mail, Phone, Users, MapPin, Layers, Send, CheckCircle2 } from "lucide-react";
import LocationInput from "@/components/shared/location-input";
import { trackConversionEvent } from "@/lib/analytics";

function timeToMinutes(hourStr: string, minStr: string, ampm: string): number {
  let hour = parseInt(hourStr, 10);
  const min = parseInt(minStr, 10);
  if (ampm === "PM" && hour !== 12) hour += 12;
  if (ampm === "AM" && hour === 12) hour = 0;
  return hour * 60 + min;
}

function validateName(name: string): boolean {
  return /^[a-zA-Z\s.-]+$/.test(name.trim());
}

function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function validatePhone(phone: string): boolean {
  const digitsOnly = phone.replace(/\D/g, "");
  return digitsOnly.length === 10;
}

export default function CorporateInquiryPage() {
  const [formData, setFormData] = useState({
    companyName: "",
    contactName: "",
    email: "",
    phone: "",
    employeeCount: "",
    pickupLocations: "",
    serviceType: "Employee Transportation Shuttle",
    gender: "Male",
    shiftStartHour: "09",
    shiftStartMinute: "00",
    shiftStartAmpm: "AM",
    shiftEndHour: "06",
    shiftEndMinute: "00",
    shiftEndAmpm: "PM",
    requirements: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    // 1. Shift Time Validation
    const startMins = timeToMinutes(formData.shiftStartHour, formData.shiftStartMinute, formData.shiftStartAmpm);
    const endMins = timeToMinutes(formData.shiftEndHour, formData.shiftEndMinute, formData.shiftEndAmpm);
    if (startMins === endMins) {
      setError("Shift End Time cannot be equal to Shift Start Time.");
      setLoading(false);
      return;
    }
    if (startMins > endMins) {
      setError("Shift End Time must be after Shift Start Time.");
      setLoading(false);
      return;
    }

    // 2. Contact Name Validation
    if (!validateName(formData.contactName)) {
      setError("Contact Name can only contain alphabetic characters.");
      setLoading(false);
      return;
    }

    // 3. Email Validation
    if (!validateEmail(formData.email)) {
      setError("Please enter a valid work email address.");
      setLoading(false);
      return;
    }

    // 4. Mobile Number Validation
    const digitsPhone = formData.phone.replace(/\D/g, "");
    if (digitsPhone.length !== 10) {
      setError("Mobile number must be exactly 10 digits.");
      setLoading(false);
      return;
    }

    const shiftIn = `${formData.shiftStartHour}:${formData.shiftStartMinute} ${formData.shiftStartAmpm}`;
    const shiftOut = `${formData.shiftEndHour}:${formData.shiftEndMinute} ${formData.shiftEndAmpm}`;
    const formattedReqs = `Gender: ${formData.gender}. Shift Timings: In at ${shiftIn}, Out at ${shiftOut}.${formData.requirements ? ` Notes: ${formData.requirements}` : ""}`;

    const payload = {
      companyName: formData.companyName,
      contactName: formData.contactName,
      email: formData.email,
      phone: `+91${digitsPhone}`,
      serviceType: `${formData.serviceType} (Shift In: ${shiftIn} | Out: ${shiftOut})`,
      employeeCount: formData.employeeCount ? Number(formData.employeeCount) : null,
      pickupLocations: formData.pickupLocations || null,
      requirements: formattedReqs,
    };

    try {
      const res = await fetch("/api/corporate/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        const resData = await res.json().catch(() => null);
        try {
          const leadRecord = {
            id: resData?.id || `corp_${Date.now()}`,
            bookingRef: `TT-${Date.now().toString().slice(-6)}`,
            customerName: payload.contactName,
            companyName: payload.companyName,
            email: payload.email,
            phone: payload.phone,
            tripType: payload.serviceType,
            pickupLocation: payload.pickupLocations || "Pickup Locations Detailed in Scope",
            dropLocation: "Office Hub / Multiple Drop Points",
            status: "NEW",
            notes: payload.requirements,
            date: new Date().toISOString().slice(0, 10),
            createdAt: new Date().toISOString()
          };
          const existingLeads = localStorage.getItem("user_uploaded_crm_leads");
          const list = existingLeads ? JSON.parse(existingLeads) : [];
          list.unshift(leadRecord);
          localStorage.setItem("user_uploaded_crm_leads", JSON.stringify(list));
          window.dispatchEvent(new Event("crm_leads_updated"));
        } catch (e) {
          console.error("Failed to sync corporate lead locally:", e);
        }

        setSuccess(true);
        trackConversionEvent("corporate_quote_request", {
          form_type: "corporate_inquiry_page",
          trip_type: formData.serviceType,
        });
        trackConversionEvent("form_submission", {
          form_type: "corporate_inquiry_page",
        });
        setFormData({
          companyName: "",
          contactName: "",
          email: "",
          phone: "",
          employeeCount: "",
          pickupLocations: "",
          serviceType: "Employee Transportation Shuttle",
          gender: "Male",
          shiftStartHour: "09",
          shiftStartMinute: "00",
          shiftStartAmpm: "AM",
          shiftEndHour: "06",
          shiftEndMinute: "00",
          shiftEndAmpm: "PM",
          requirements: "",
        });
      } else {
        const data = await res.json();
        setError(data.error?.message || "Failed to submit corporate inquiry. Please check your inputs.");
      }
    } catch (err) {
      console.error(err);
      setError("An unexpected network error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-background min-h-screen text-slate-100 py-16 px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
      <div className="max-w-4xl mx-auto w-full space-y-12">
        {/* Intro Head */}
        <div className="text-center space-y-4">
          <span className="text-xs font-bold text-accent uppercase tracking-widest block">Corporate B2B Logistics</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-50 tracking-tight leading-tight">
            Corporate Travel & Employee Shuttle Contract Inquiries
          </h1>
          <p className="text-slate-400 max-w-2xl mx-auto text-sm">
            Optimize your daily employee routes and executive transits. Submit your corporate requirements below and our logistic team will design a custom proposal.
          </p>
        </div>

        {success ? (
          <div className="glassmorphism p-8 rounded-2xl border border-green-500/20 text-center space-y-6 max-w-xl mx-auto">
            <CheckCircle2 className="w-16 h-16 text-green-400 mx-auto animate-bounce" />
            <h2 className="text-2xl font-bold text-slate-50">Inquiry Submitted Successfully</h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              Thank you for connecting with TEMP TRAVEL. Our corporate logistics manager has received your submission and will contact you via email or phone within 12 hours with a preliminary routing draft.
            </p>
            <button
              onClick={() => setSuccess(false)}
              className="bg-primary hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg text-xs tracking-wider uppercase transition-all"
            >
              Submit Another Request
            </button>
          </div>
        ) : (
          <div className="glassmorphism rounded-2xl border border-border shadow-2xl p-6 md:p-10 max-w-3xl mx-auto relative">
            <h2 className="text-xl font-bold text-slate-50 border-b border-border pb-4 mb-6">
              Corporate Requirement Capture Form
            </h2>

            {error && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-xs py-2 px-4 rounded-lg mb-6">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Row 1: Company & Contact */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Company Name</label>
                  <div className="relative">
                    <Building2 className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Acme Tech Private Ltd"
                      value={formData.companyName}
                      onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                      className="w-full bg-background/60 border border-border rounded-lg py-2.5 pl-10 pr-4 text-sm text-slate-100 focus:outline-none focus:border-primary transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Contact Person</label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. John Doe"
                      value={formData.contactName}
                      onChange={(e) => setFormData({ ...formData, contactName: e.target.value.replace(/[^a-zA-Z\s.-]/g, "") })}
                      className="w-full bg-background/60 border border-border rounded-lg py-2.5 pl-10 pr-4 text-sm text-slate-100 focus:outline-none focus:border-primary transition-all"
                    />
                  </div>
                </div>
              </div>

              {/* Row 2: Email & Phone */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Work Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <input
                      type="email"
                      required
                      placeholder="e.g. hr@acmetech.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-background/60 border border-border rounded-lg py-2.5 pl-10 pr-4 text-sm text-slate-100 focus:outline-none focus:border-primary transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Mobile Number (10 Digits)</label>
                  <div className="relative">
                    <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <input
                      type="tel"
                      required
                      maxLength={10}
                      placeholder="e.g. 7011729639"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value.replace(/\D/g, "").slice(0, 10) })}
                      className="w-full bg-background/60 border border-border rounded-lg py-2.5 pl-10 pr-4 text-sm text-slate-100 focus:outline-none focus:border-primary transition-all font-mono"
                    />
                  </div>
                </div>
              </div>

              {/* Row 3: Employee Count, Service Type, Gender */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Approx Employee Count</label>
                  <div className="relative">
                    <Users className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <input
                      type="number"
                      placeholder="e.g. 150"
                      value={formData.employeeCount}
                      onChange={(e) => setFormData({ ...formData, employeeCount: e.target.value })}
                      className="w-full bg-background/60 border border-border rounded-lg py-2.5 pl-10 pr-4 text-sm text-slate-100 focus:outline-none focus:border-primary transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Select Service Type</label>
                  <div className="relative">
                    <Layers className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <select
                      value={formData.serviceType}
                      onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                      className="w-full bg-background/60 border border-border rounded-lg py-2.5 pl-10 pr-4 text-sm text-slate-100 focus:outline-none focus:border-primary transition-all appearance-none"
                    >
                      <option value="Employee Transportation Shuttle" className="bg-surface">Employee Transportation Shuttle</option>
                      <option value="Executive Monthly Cabs" className="bg-surface">Executive Monthly Cabs</option>
                      <option value="Event Logistics Support" className="bg-surface">Event Logistics Support</option>
                      <option value="Airport VIP Transfers" className="bg-surface">Airport VIP Transfers</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Passenger Gender</label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <select
                      value={formData.gender}
                      onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                      className="w-full bg-background/60 border border-border rounded-lg py-2.5 pl-10 pr-4 text-sm text-slate-100 focus:outline-none focus:border-primary transition-all appearance-none"
                    >
                      <option value="Male" className="bg-surface">Male</option>
                      <option value="Female" className="bg-surface">Female</option>
                      <option value="Other" className="bg-surface">Other</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Row 4: Shift Start Time (In) & Shift End Time (Out) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Shift Start Time (Shift In) *</label>
                  <div className="flex gap-2">
                    <select
                      value={formData.shiftStartHour}
                      onChange={(e) => setFormData({ ...formData, shiftStartHour: e.target.value })}
                      className="flex-1 bg-background/60 border border-border rounded-lg py-2.5 px-3 text-sm text-slate-100 focus:outline-none focus:border-primary font-mono"
                    >
                      {["01","02","03","04","05","06","07","08","09","10","11","12"].map(h => (
                        <option key={h} value={h} className="bg-surface">{h}</option>
                      ))}
                    </select>
                    <select
                      value={formData.shiftStartMinute}
                      onChange={(e) => setFormData({ ...formData, shiftStartMinute: e.target.value })}
                      className="flex-1 bg-background/60 border border-border rounded-lg py-2.5 px-3 text-sm text-slate-100 focus:outline-none focus:border-primary font-mono"
                    >
                      {["00","15","30","45"].map(m => (
                        <option key={m} value={m} className="bg-surface">{m}</option>
                      ))}
                    </select>
                    <select
                      value={formData.shiftStartAmpm}
                      onChange={(e) => setFormData({ ...formData, shiftStartAmpm: e.target.value })}
                      className="bg-background/60 border border-border rounded-lg py-2.5 px-3 text-sm text-slate-100 focus:outline-none focus:border-primary font-bold"
                    >
                      <option value="AM" className="bg-surface">AM</option>
                      <option value="PM" className="bg-surface">PM</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Shift End Time (Shift Out) *</label>
                  <div className="flex gap-2">
                    <select
                      value={formData.shiftEndHour}
                      onChange={(e) => setFormData({ ...formData, shiftEndHour: e.target.value })}
                      className="flex-1 bg-background/60 border border-border rounded-lg py-2.5 px-3 text-sm text-slate-100 focus:outline-none focus:border-primary font-mono"
                    >
                      {["01","02","03","04","05","06","07","08","09","10","11","12"].map(h => (
                        <option key={h} value={h} className="bg-surface">{h}</option>
                      ))}
                    </select>
                    <select
                      value={formData.shiftEndMinute}
                      onChange={(e) => setFormData({ ...formData, shiftEndMinute: e.target.value })}
                      className="flex-1 bg-background/60 border border-border rounded-lg py-2.5 px-3 text-sm text-slate-100 focus:outline-none focus:border-primary font-mono"
                    >
                      {["00","15","30","45"].map(m => (
                        <option key={m} value={m} className="bg-surface">{m}</option>
                      ))}
                    </select>
                    <select
                      value={formData.shiftEndAmpm}
                      onChange={(e) => setFormData({ ...formData, shiftEndAmpm: e.target.value })}
                      className="bg-background/60 border border-border rounded-lg py-2.5 px-3 text-sm text-slate-100 focus:outline-none focus:border-primary font-bold"
                    >
                      <option value="AM" className="bg-surface">AM</option>
                      <option value="PM" className="bg-surface">PM</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Pickup locations */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Primary Pickup / Drop Locations</label>
                <LocationInput
                  required
                  placeholder="e.g. Airport, Hinjewadi, BKC, Connaught Place"
                  value={formData.pickupLocations}
                  onChange={(val) => setFormData({ ...formData, pickupLocations: val })}
                />
              </div>

              {/* Requirements details */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Custom Requirements / Notes</label>
                <textarea
                  rows={4}
                  placeholder="Detail preferred shift hours (In/Out timings), route distances, or vehicle model expectations (e.g. sedans, travellers)..."
                  value={formData.requirements}
                  onChange={(e) => setFormData({ ...formData, requirements: e.target.value })}
                  className="w-full bg-background/60 border border-border rounded-lg py-2.5 px-4 text-sm text-slate-100 focus:outline-none focus:border-primary transition-all resize-none"
                />
              </div>

              {/* Submit button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-blue-700 text-white font-bold py-3.5 rounded-lg tracking-wider uppercase transition-all shadow-lg hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50"
              >
                {loading ? (
                  <span>Submitting Inquiry...</span>
                ) : (
                  <>
                    <span>Send Proposal Request</span>
                    <Send className="w-4.5 h-4.5" />
                  </>
                )}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

