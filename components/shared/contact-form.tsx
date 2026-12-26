"use client";

import React, { useState } from "react";
import { ChevronRight, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { trackConversionEvent } from "@/lib/analytics";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    const nameTrim = formData.name.trim();
    if (!/^[a-zA-Z\s.-]+$/.test(nameTrim)) {
      setError("Name can only contain alphabetic characters.");
      setLoading(false);
      return;
    }

    const emailTrim = formData.email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrim)) {
      setError("Please enter a valid email address.");
      setLoading(false);
      return;
    }

    const phoneTrim = formData.phone.trim();
    if (phoneTrim && phoneTrim.replace(/\D/g, "").length !== 10) {
      setError("Mobile number must be exactly 10 digits.");
      setLoading(false);
      return;
    }

    // Prepare payload
    const payload = {
      name: nameTrim,
      email: emailTrim,
      phone: phoneTrim ? `+91${phoneTrim.replace(/\D/g, "")}` : null,
      subject: formData.subject.trim() || null,
      message: formData.message.trim(),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        if (data.error && typeof data.error === "object") {
          const formErrors = Array.isArray(data.error.formErrors) ? data.error.formErrors : [];
          const fieldErrors =
            data.error.fieldErrors && typeof data.error.fieldErrors === "object"
              ? Object.values(data.error.fieldErrors).flatMap((v: unknown) =>
                  Array.isArray(v) ? v.map(String) : [String(v)]
                )
              : Object.values(data.error).flatMap((v: unknown) =>
                  Array.isArray(v)
                    ? v.map(String)
                    : v && typeof v === "object"
                    ? Object.values(v).flat().map(String)
                    : [String(v)]
                );
          const errorMessage = [...formErrors, ...fieldErrors].filter(Boolean).join(", ");
          throw new Error(errorMessage || "Failed to submit inquiry.");
        }
        throw new Error(typeof data.error === "string" ? data.error : "Failed to submit inquiry.");
      }

      setSuccess(true);
      trackConversionEvent("contact_form_submit", { form_type: "contact_form" });
      trackConversionEvent("form_submission", { form_type: "contact_form" });
      try {
        const leadRecord = {
          id: data.id || `contact_${Date.now()}`,
          bookingRef: `TT-${Date.now().toString().slice(-6)}`,
          customerName: payload.name,
          companyName: "",
          email: payload.email,
          phone: payload.phone || "",
          tripType: payload.subject ? `Contact Inquiry (${payload.subject})` : "General Query",
          pickupLocation: "N/A",
          dropLocation: "N/A",
          status: "NEW",
          notes: payload.message,
          date: new Date().toISOString().slice(0, 10),
          createdAt: new Date().toISOString()
        };
        const existingLeads = localStorage.getItem("user_uploaded_crm_leads");
        const list = existingLeads ? JSON.parse(existingLeads) : [];
        list.unshift(leadRecord);
        localStorage.setItem("user_uploaded_crm_leads", JSON.stringify(list));
        window.dispatchEvent(new Event("crm_leads_updated"));
      } catch (e) {
        console.error("Failed to sync local contact lead:", e);
      }
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });
    } catch (err: any) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="bg-slate-900/40 border border-emerald-500/30 rounded-2xl p-8 text-center space-y-4 glassmorphism flex flex-col items-center justify-center min-h-[350px]">
        <div className="bg-emerald-500/10 p-4 rounded-full text-emerald-400 border border-emerald-500/20">
          <CheckCircle2 className="w-12 h-12" />
        </div>
        <h3 className="text-xl font-bold text-slate-50">Message Submitted!</h3>
        <p className="text-sm text-slate-300 max-w-md mx-auto">
          Thank you for getting in touch. Your message has been logged in our sales panel. Our support team will respond to your registered email address within 24 hours.
        </p>
        <button
          onClick={() => setSuccess(false)}
          className="mt-2 text-xs font-semibold text-accent hover:underline"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <div className="bg-slate-900/40 border border-white/5 rounded-2xl p-6 md:p-8 space-y-6 glassmorphism">
      <h3 className="text-xl font-bold text-slate-50">Send Inquiry Message</h3>
      
      {error && (
        <div className="bg-rose-500/10 border border-rose-500/30 rounded-lg p-4 flex gap-3 text-xs text-rose-300 items-start">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <form className="space-y-4" onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Your Name *</label>
            <input
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value.replace(/[^a-zA-Z\s.-]/g, "") }))}
              placeholder="e.g. John Doe"
              className="w-full bg-slate-950/50 border border-white/10 rounded-lg py-2 px-4 text-sm text-slate-100 focus:outline-none focus:border-primary transition-all"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Email Address *</label>
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="e.g. john@example.com"
              className="w-full bg-slate-950/50 border border-white/10 rounded-lg py-2 px-4 text-sm text-slate-100 focus:outline-none focus:border-primary transition-all"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Mobile Number (10 Digits)</label>
            <input
              type="tel"
              name="phone"
              maxLength={10}
              value={formData.phone}
              onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value.replace(/\D/g, "").slice(0, 10) }))}
              placeholder="e.g. 7011729639"
              className="w-full bg-slate-950/50 border border-white/10 rounded-lg py-2 px-4 text-sm text-slate-100 focus:outline-none focus:border-primary transition-all font-mono"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Subject / Purpose</label>
            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="e.g. Outstation Tour Rental Query"
              className="w-full bg-slate-950/50 border border-white/10 rounded-lg py-2 px-4 text-sm text-slate-100 focus:outline-none focus:border-primary transition-all"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Message Details *</label>
          <textarea
            name="message"
            rows={5}
            required
            value={formData.message}
            onChange={handleChange}
            placeholder="Describe your tour dates, routes, or corporate fleet requirements..."
            className="w-full bg-slate-950/50 border border-white/10 rounded-lg py-2.5 px-4 text-sm text-slate-100 focus:outline-none focus:border-primary transition-all resize-none"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-blue-700 disabled:bg-primary/50 text-white font-bold py-3 rounded-lg shadow-lg tracking-wider transition-all"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Sending Inquiry...</span>
            </>
          ) : (
            <>
              <span>Send Message Inquiry</span>
              <ChevronRight className="w-5 h-5" />
            </>
          )}
        </button>
      </form>
    </div>
  );
}
