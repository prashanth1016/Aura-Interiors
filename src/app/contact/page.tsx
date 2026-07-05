"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Send,
  Upload,
  Sparkles,
  Check,
  Phone,
  Mail,
  MapPin,
  Clock,
  Calculator,
  Hourglass,
  ShieldCheck,
} from "lucide-react";
import Magnetic from "@/components/animations/magnetic";
import Reveal from "@/components/animations/reveal";
import FAQ from "@/components/sections/faq";


export default function ContactPage() {
  const [activeTab, setActiveTab] = useState<"inquiry" | "estimator">("inquiry");

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    city: "Chennai",
    propertyType: "apartment",
    budget: "₹25L - ₹50L",
    location: "",
    contactTime: "morning",
    requirement: "",
  });
  const [fileName, setFileName] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Estimator State
  const [estProperty, setEstProperty] = useState("apartment");
  const [estArea, setEstArea] = useState(1200);
  const [estBedrooms, setEstBedrooms] = useState(3);
  const [estGrade, setEstGrade] = useState("premium");
  const [estFurniture, setEstFurniture] = useState("yes");
  const [estCeiling, setEstCeiling] = useState("yes");
  const [estLighting, setEstLighting] = useState("designer");
  const [estStorage, setEstStorage] = useState("standard");

  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(0);
  const [estTimeline, setEstTimeline] = useState(45);
  const [estPackageName, setEstPackageName] = useState("Aura Elegance");

  // Price Estimator Logic
  useEffect(() => {
    const rates: Record<string, Record<string, number>> = {
      apartment: { basic: 400, premium: 750, luxury: 1400 },
      villa: { basic: 500, premium: 900, luxury: 1800 },
      office: { basic: 350, premium: 650, luxury: 1200 },
      restaurant: { basic: 600, premium: 1100, luxury: 2200 },
    };

    const baseRate = rates[estProperty]?.[estGrade] || 750;
    let calculatedCost = baseRate * estArea;

    if (estProperty === "apartment" || estProperty === "villa") {
      calculatedCost += estBedrooms * 45000;
    }

    let factor = 1.0;
    if (estFurniture === "yes") factor += 0.25;
    if (estCeiling === "yes") factor += 0.12;
    if (estLighting === "designer") factor += 0.08;
    if (estStorage === "luxury") factor += 0.15;

    calculatedCost *= factor;

    setMinPrice(Math.round(calculatedCost * 0.95));
    setMaxPrice(Math.round(calculatedCost * 1.15));

    let days = 35;
    if (estArea > 1500) days += 15;
    if (estGrade === "luxury") days += 20;
    if (estProperty === "villa") days += 15;
    setEstTimeline(days);

    if (estGrade === "basic") {
      setEstPackageName("Aura Essential");
    } else if (estGrade === "premium") {
      setEstPackageName("Aura Elegance");
    } else {
      setEstPackageName("Aura Sovereign");
    }
  }, [
    estProperty,
    estArea,
    estBedrooms,
    estGrade,
    estFurniture,
    estCeiling,
    estLighting,
    estStorage,
  ]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFileName(e.target.files[0].name);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.email) {
      alert("Please fill in all primary fields.");
      return;
    }
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
    }, 1500);
  };

  const resetForm = () => {
    setFormData({
      name: "",
      phone: "",
      email: "",
      city: "Chennai",
      propertyType: "apartment",
      budget: "₹25L - ₹50L",
      location: "",
      contactTime: "morning",
      requirement: "",
    });
    setFileName(null);
    setSubmitSuccess(false);
  };

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(val);
  };

  return (
    <div className="pt-24 bg-warm-white min-h-screen">
      {/* Editorial Header */}
      <section className="py-16">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16">
          <Reveal direction="up">
            <div className="max-w-4xl text-left">
              <span className="section-label block mb-4">11 / Concierge Desk</span>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-light text-matte-black tracking-tight leading-[0.92] font-playfair mb-8">
                Inquire &{" "}
                <span className="text-stroke-champagne font-extralight block tracking-[0.05em] mt-2 font-inter">
                  ESTIMATE
                </span>
              </h1>
              <p className="text-base md:text-lg text-warm-grey font-light leading-relaxed max-w-2xl body-serif text-[1.15rem]">
                Book a design consultation or compute your project budget instantly. Our Pallikaranai-based architecture team provides comprehensive pricing clarity.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Selector Tabs */}
      <section className="py-6">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 flex justify-start">
          <div className="flex bg-stone/10 p-1.5 border border-stone/25 shadow-sm">
            <button
              onClick={() => setActiveTab("inquiry")}
              className={`px-6 py-3 text-[11px] uppercase tracking-[0.2em] font-semibold transition-all duration-300 font-inter cursor-pointer ${
                activeTab === "inquiry"
                  ? "bg-matte-black text-warm-white shadow-md"
                  : "text-matte-black/60 hover:text-matte-black"
              }`}
            >
              Request Consultation
            </button>
            <button
              onClick={() => setActiveTab("estimator")}
              className={`px-6 py-3 text-[11px] uppercase tracking-[0.2em] font-semibold transition-all duration-300 font-inter cursor-pointer ${
                activeTab === "estimator"
                  ? "bg-matte-black text-warm-white shadow-md"
                  : "text-matte-black/60 hover:text-matte-black"
              }`}
            >
              Instant Budget Planner
            </button>
          </div>
        </div>
      </section>

      {/* Main Grid */}
      <section className="pb-24 md:pb-32">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column: Form / Estimator Inputs */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              {activeTab === "inquiry" ? (
                <motion.div
                  key="inquiry-form"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.4 }}
                  className="glass-panel p-8 md:p-12 border border-stone/25 shadow-card"
                >
                  <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-left">
                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] tracking-widest text-champagne font-bold uppercase font-inter">Full Name *</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        placeholder="Enter your name"
                        className="bg-transparent border-b border-stone/30 focus:border-champagne p-3 text-xs outline-none text-matte-black transition-all duration-300 w-full font-inter"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] tracking-widest text-champagne font-bold uppercase font-inter">Phone Number *</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                        placeholder="Enter phone number"
                        className="bg-transparent border-b border-stone/30 focus:border-champagne p-3 text-xs outline-none text-matte-black transition-all duration-300 w-full font-inter"
                      />
                    </div>

                    <div className="flex flex-col gap-2 sm:col-span-2">
                      <label className="text-[10px] tracking-widest text-champagne font-bold uppercase font-inter">Email Address *</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        placeholder="name@example.com"
                        className="bg-transparent border-b border-stone/30 focus:border-champagne p-3 text-xs outline-none text-matte-black transition-all duration-300 w-full font-inter"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] tracking-widest text-champagne font-bold uppercase font-inter">City</label>
                      <select
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        className="bg-transparent border-b border-stone/30 focus:border-champagne p-3 text-xs outline-none text-matte-black transition-all duration-300 w-full font-inter"
                      >
                        <option value="Chennai">Chennai</option>
                        <option value="Bangalore">Bangalore</option>
                        <option value="Coimbatore">Coimbatore</option>
                      </select>
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] tracking-widest text-champagne font-bold uppercase font-inter">Project Site Locality</label>
                      <input
                        type="text"
                        name="location"
                        value={formData.location}
                        onChange={handleInputChange}
                        placeholder="e.g. Pallikaranai, ECR, Adyar"
                        className="bg-transparent border-b border-stone/30 focus:border-champagne p-3 text-xs outline-none text-matte-black transition-all duration-300 w-full font-inter"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] tracking-widest text-champagne font-bold uppercase font-inter">Property Type</label>
                      <select
                        name="propertyType"
                        value={formData.propertyType}
                        onChange={handleInputChange}
                        className="bg-transparent border-b border-stone/30 focus:border-champagne p-3 text-xs outline-none text-matte-black transition-all duration-300 w-full font-inter"
                      >
                        <option value="apartment">Premium Apartment</option>
                        <option value="villa">Luxury Villa</option>
                        <option value="office">Corporate Office</option>
                        <option value="restaurant">Boutique Cafe / Retail</option>
                      </select>
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] tracking-widest text-champagne font-bold uppercase font-inter">Estimated Budget</label>
                      <select
                        name="budget"
                        value={formData.budget}
                        onChange={handleInputChange}
                        className="bg-transparent border-b border-stone/30 focus:border-champagne p-3 text-xs outline-none text-matte-black transition-all duration-300 w-full font-inter"
                      >
                        <option value="Under ₹25L">Under ₹25L</option>
                        <option value="₹25L - ₹50L">₹25L - ₹50L</option>
                        <option value="₹50L - ₹80L">₹50L - ₹80L</option>
                        <option value="₹80L - ₹1.2Cr">₹80L - ₹1.2Cr</option>
                        <option value="₹1.2Cr+">₹1.2Cr+</option>
                      </select>
                    </div>

                    <div className="flex flex-col gap-2 sm:col-span-2">
                      <label className="text-[10px] tracking-widest text-champagne font-bold uppercase font-inter">Preferred Callback Time</label>
                      <div className="grid grid-cols-3 gap-3 mt-1">
                        {["morning", "afternoon", "evening"].map((time) => (
                          <button
                            key={time}
                            type="button"
                            onClick={() => setFormData((prev) => ({ ...prev, contactTime: time }))}
                            className={`py-3 text-[10px] uppercase tracking-widest font-bold border transition-all duration-300 font-inter cursor-pointer ${
                              formData.contactTime === time
                                ? "bg-matte-black text-warm-white border-matte-black"
                                : "bg-transparent border-stone/30 text-matte-black/75 hover:border-matte-black"
                            }`}
                          >
                            {time}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col gap-2 sm:col-span-2">
                      <label className="text-[10px] tracking-widest text-champagne font-bold uppercase font-inter">Requirements Scope</label>
                      <textarea
                        name="requirement"
                        rows={3}
                        value={formData.requirement}
                        onChange={handleInputChange}
                        placeholder="Describe your design goals, materials, or civil modifications..."
                        className="bg-transparent border-b border-stone/30 focus:border-champagne p-3 text-xs outline-none text-matte-black transition-all duration-300 w-full resize-none font-inter"
                      />
                    </div>

                    <div className="flex flex-col gap-2 sm:col-span-2">
                      <label className="text-[10px] tracking-widest text-champagne font-bold uppercase font-inter">Architectural Layout Blueprint (Optional)</label>
                      <div className="border border-dashed border-stone/40 p-6 bg-stone/5 hover:bg-stone/10 transition-colors duration-300 flex flex-col items-center justify-center gap-2 cursor-pointer relative">
                        <input
                          type="file"
                          id="floor-plan"
                          accept=".pdf,.png,.jpg,.jpeg"
                          onChange={handleFileChange}
                          className="absolute inset-0 opacity-0 cursor-pointer"
                        />
                        <Upload className="w-5 h-5 text-champagne" />
                        <span className="text-[10px] uppercase tracking-wider text-matte-black/60 font-inter">
                          {fileName ? fileName : "Upload PDF or Image Layout Blueprint"}
                        </span>
                      </div>
                    </div>

                    <div className="sm:col-span-2 mt-4">
                      <Magnetic strength={0.15}>
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="w-full py-4.5 bg-matte-black text-warm-white hover:bg-champagne hover:text-warm-white transition-all duration-500 text-[11px] font-bold uppercase tracking-[0.3em] flex items-center justify-center gap-2 shadow-luxury cursor-pointer font-inter"
                        >
                          {isSubmitting ? (
                            <span>TRANSMITTING INQUIRY...</span>
                          ) : (
                            <>
                              <Send className="w-4 h-4" /> Book Design Consultation
                            </>
                          )}
                        </button>
                      </Magnetic>
                    </div>
                  </form>
                </motion.div>
              ) : (
                <motion.div
                  key="estimator-form"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.4 }}
                  className="glass-panel p-8 md:p-12 border border-stone/25 shadow-card flex flex-col gap-8"
                >
                  {/* Property Selector */}
                  <div className="flex flex-col gap-3">
                    <span className="text-[10px] tracking-widest text-champagne font-bold uppercase font-inter">Property Definition</span>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {["apartment", "villa", "office", "restaurant"].map((type) => (
                        <button
                          key={type}
                          onClick={() => setEstProperty(type)}
                          className={`py-3.5 text-[10px] uppercase tracking-widest font-bold border transition-all duration-300 font-inter cursor-pointer ${
                            estProperty === type
                              ? "bg-matte-black text-warm-white border-matte-black"
                              : "bg-transparent border-stone/30 text-matte-black/75 hover:border-matte-black"
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Carpet Area Slider */}
                  <div className="flex flex-col gap-3">
                    <div className="flex justify-between text-[10px] tracking-widest text-champagne font-bold uppercase font-inter">
                      <span>Carpet Area</span>
                      <span className="text-matte-black font-semibold">{estArea} Sq.Ft.</span>
                    </div>
                    <input
                      type="range"
                      min="300"
                      max="8000"
                      step="50"
                      value={estArea}
                      onChange={(e) => setEstArea(Number(e.target.value))}
                      className="w-full h-[2px] bg-stone/30 accent-champagne appearance-none cursor-pointer outline-none"
                    />
                    <div className="flex justify-between text-[9px] text-warm-grey uppercase tracking-widest font-light font-inter">
                      <span>300 Sqft</span>
                      <span>8000 Sqft</span>
                    </div>
                  </div>

                  {/* Room Config */}
                  {(estProperty === "apartment" || estProperty === "villa") && (
                    <div className="flex flex-col gap-3">
                      <span className="text-[10px] tracking-widest text-champagne font-bold uppercase font-inter">Room Configuration</span>
                      <div className="flex flex-wrap gap-3">
                        {[1, 2, 3, 4, 5].map((num) => (
                          <button
                            key={num}
                            onClick={() => setEstBedrooms(num)}
                            className={`w-12 h-12 flex items-center justify-center text-[10px] font-bold border transition-all duration-300 font-inter cursor-pointer ${
                              estBedrooms === num
                                ? "bg-matte-black text-warm-white border-matte-black"
                                : "bg-transparent border-stone/30 text-matte-black/75 hover:border-matte-black"
                            }`}
                          >
                            {num} BHK
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Material Grade */}
                  <div className="flex flex-col gap-3">
                    <span className="text-[10px] tracking-widest text-champagne font-bold uppercase font-inter">Material Specification Grade</span>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {[
                        { id: "basic", label: "Essential", desc: "Premium laminate finishes" },
                        { id: "premium", label: "Elegance", desc: "Aura oak veneers & stone" },
                        { id: "luxury", label: "Sovereign", desc: "Imported marble & PU gloss" },
                      ].map((grade) => (
                        <button
                          key={grade.id}
                          onClick={() => setEstGrade(grade.id)}
                          className={`p-5 flex flex-col items-start gap-1.5 border text-left transition-all duration-300 font-inter cursor-pointer ${
                            estGrade === grade.id
                              ? "bg-matte-black text-warm-white border-matte-black"
                              : "bg-transparent border-stone/30 text-matte-black/75 hover:border-matte-black"
                          }`}
                        >
                          <span className="text-[11px] uppercase tracking-wider font-bold">{grade.label}</span>
                          <span className={`text-[9px] font-light ${estGrade === grade.id ? "text-stone/70" : "text-warm-grey"}`}>
                            {grade.desc}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Options */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Loose Furniture */}
                    <div className="flex flex-col gap-3">
                      <span className="text-[9px] tracking-widest text-champagne font-bold uppercase font-inter">Loose Furniture design</span>
                      <div className="grid grid-cols-2 gap-3">
                        {["yes", "no"].map((val) => (
                          <button
                            key={val}
                            onClick={() => setEstFurniture(val)}
                            className={`py-2 text-[10px] uppercase tracking-widest font-bold border transition-all duration-300 font-inter cursor-pointer ${
                              estFurniture === val
                                ? "bg-matte-black text-warm-white border-matte-black"
                                : "bg-transparent border-stone/30 text-matte-black/75 hover:border-matte-black"
                            }`}
                          >
                            {val}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* False Ceiling */}
                    <div className="flex flex-col gap-3">
                      <span className="text-[9px] tracking-widest text-champagne font-bold uppercase font-inter">False Ceiling Details</span>
                      <div className="grid grid-cols-2 gap-3">
                        {["yes", "no"].map((val) => (
                          <button
                            key={val}
                            onClick={() => setEstCeiling(val)}
                            className={`py-2 text-[10px] uppercase tracking-widest font-bold border transition-all duration-300 font-inter cursor-pointer ${
                              estCeiling === val
                                ? "bg-matte-black text-warm-white border-matte-black"
                                : "bg-transparent border-stone/30 text-matte-black/75 hover:border-matte-black"
                            }`}
                          >
                            {val}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Lighting */}
                    <div className="flex flex-col gap-3">
                      <span className="text-[9px] tracking-widest text-champagne font-bold uppercase font-inter">MEP & Lighting Automation</span>
                      <div className="grid grid-cols-2 gap-3">
                        {[
                          { id: "standard", label: "Standard" },
                          { id: "designer", label: "Designer Automation" },
                        ].map((val) => (
                          <button
                            key={val.id}
                            onClick={() => setEstLighting(val.id)}
                            className={`py-2 text-[10px] uppercase tracking-widest font-bold border transition-all duration-300 font-inter cursor-pointer ${
                              estLighting === val.id
                                ? "bg-matte-black text-warm-white border-matte-black"
                                : "bg-transparent border-stone/30 text-matte-black/75 hover:border-matte-black"
                            }`}
                          >
                            {val.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Storage */}
                    <div className="flex flex-col gap-3">
                      <span className="text-[9px] tracking-widest text-champagne font-bold uppercase font-inter">Wardrobe & Storage Details</span>
                      <div className="grid grid-cols-2 gap-3">
                        {[
                          { id: "standard", label: "Standard" },
                          { id: "luxury", label: "Floor-to-Ceiling" },
                        ].map((val) => (
                          <button
                            key={val.id}
                            onClick={() => setEstStorage(val.id)}
                            className={`py-2 text-[10px] uppercase tracking-widest font-bold border transition-all duration-300 font-inter cursor-pointer ${
                              estStorage === val.id
                                ? "bg-matte-black text-warm-white border-matte-black"
                                : "bg-transparent border-stone/30 text-matte-black/75 hover:border-matte-black"
                            }`}
                          >
                            {val.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Column: Contact Cards & Map & Estimate Report */}
          <div className="lg:col-span-4 flex flex-col gap-8 text-left lg:sticky lg:top-28">
            {activeTab === "inquiry" ? (
              <div className="flex flex-col gap-6">
                {/* Contact Cards */}
                <div className="glass-panel p-6 border border-stone/25 flex flex-col gap-4">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-stone/5 border border-stone/25 text-champagne">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-[10px] font-bold tracking-widest text-matte-black uppercase font-inter">STUDIO HEADQUARTERS</h4>
                      <p className="text-xs text-warm-grey leading-relaxed mt-1 font-inter">
                        Pallikaranai High Road, Pallikaranai, Chennai - 600100
                      </p>
                    </div>
                  </div>
                </div>

                <div className="glass-panel p-6 border border-stone/25 flex flex-col gap-4">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-stone/5 border border-stone/25 text-champagne">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-[10px] font-bold tracking-widest text-matte-black uppercase font-inter">PHONE INQUIRY</h4>
                      <p className="text-xs text-warm-grey leading-relaxed mt-1 font-inter">
                        +91-9876543210
                      </p>
                    </div>
                  </div>
                </div>

                <div className="glass-panel p-6 border border-stone/25 flex flex-col gap-4">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-stone/5 border border-stone/25 text-champagne">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-[10px] font-bold tracking-widest text-matte-black uppercase font-inter">EMAIL ASSISTANCE</h4>
                      <p className="text-xs text-warm-grey leading-relaxed mt-1 font-inter">
                        concierge@aurainteriors.com
                      </p>
                    </div>
                  </div>
                </div>

                <div className="glass-panel p-6 border border-stone/25 flex flex-col gap-4">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-stone/5 border border-stone/25 text-champagne">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-[10px] font-bold tracking-widest text-matte-black uppercase font-inter">BUSINESS HOURS</h4>
                      <p className="text-xs text-warm-grey leading-relaxed mt-1 font-inter">
                        Mon - Sat: 09:30 AM - 07:30 PM (Sunday Closed)
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              /* Dynamic Cost Report Box */
              <div className="glass-panel-dark p-8 border border-white/10 shadow-elevated flex flex-col gap-6 relative overflow-hidden text-warm-white">
                <div className="absolute -right-20 -top-20 w-44 h-44 bg-champagne/15 rounded-full blur-[100px]" />
                
                <div className="flex items-center gap-3 relative z-10">
                  <Calculator className="w-5 h-5 text-champagne" />
                  <span className="text-[9px] tracking-widest font-bold text-champagne font-inter uppercase">ESTIMATED INVESTMENT RANGE</span>
                </div>
                
                <div className="flex flex-col gap-1 border-b border-white/15 pb-6 relative z-10">
                  <span className="text-3xl md:text-4xl font-semibold text-warm-white font-inter">
                    {formatCurrency(minPrice)} - {formatCurrency(maxPrice)}
                  </span>
                  <span className="text-[9px] text-warm-grey uppercase tracking-widest font-light font-inter">
                    *Taxes, execution & hardware inclusive
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 relative z-10 font-inter">
                  <div className="flex flex-col gap-1">
                    <span className="text-[8px] text-warm-grey uppercase tracking-widest font-semibold">SCHEDULE</span>
                    <div className="flex items-center gap-2 text-xs font-semibold text-warm-white">
                      <Hourglass className="w-4 h-4 text-champagne" />
                      <span>{estTimeline} Working Days</span>
                    </div>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-[8px] text-warm-grey uppercase tracking-widest font-semibold">SPEC GRADE</span>
                    <div className="flex items-center gap-2 text-xs font-semibold text-warm-white">
                      <ShieldCheck className="w-4 h-4 text-champagne" />
                      <span>{estPackageName}</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-3 justify-between items-start border border-white/5 bg-white/3 p-5 relative z-10">
                  <span className="text-[10px] tracking-widest font-bold text-champagne font-inter uppercase">Material & Sizing Spec sheet</span>
                  <p className="text-xs text-warm-grey leading-relaxed font-light font-inter">
                    Estimations depend on room layouts, structural civil plans, and veneer blocks chosen at showrooms.
                  </p>
                  <button
                    onClick={() => {
                      setActiveTab("inquiry");
                      setFormData((prev) => ({
                        ...prev,
                        requirement: `Computed instant estimator budget: ${formatCurrency(minPrice)} - ${formatCurrency(maxPrice)} for a ${estArea} sqft ${estProperty} using ${estPackageName} specs.`,
                      }));
                    }}
                    className="text-xs text-warm-white font-bold border-b border-champagne pb-0.5 hover:text-champagne transition-colors mt-2 uppercase tracking-widest font-inter cursor-pointer"
                  >
                    SUBMIT SPEC BLUEPRINT →
                  </button>
                </div>
              </div>
            )}

            {/* Real Google Maps embed */}
            <div className="w-full aspect-[4/3] border border-stone/25 shadow-card relative overflow-hidden bg-stone/5">
              <iframe
                title="Aura Interior Designs Pallikaranai Studio Location"
                src="https://maps.google.com/maps?q=Pallikaranai%20High%20Road,%20Chennai&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      <FAQ />

      {/* Success Modal */}
      <AnimatePresence>
        {submitSuccess && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-matte-black/85 backdrop-blur-sm flex items-center justify-center p-6"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-warm-white p-8 md:p-12 border border-champagne/40 shadow-elevated max-w-md w-full text-center relative flex flex-col items-center gap-6"
            >
              <div className="w-16 h-16 rounded-full bg-champagne/15 flex items-center justify-center text-champagne border border-champagne/40">
                <Check className="w-8 h-8" />
              </div>

              <div className="flex flex-col gap-2">
                <h3 className="text-2xl font-light text-matte-black font-playfair">Submission Successful</h3>
                <span className="text-[10px] text-champagne font-semibold tracking-widest uppercase font-inter flex items-center justify-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" /> AURA CONCIERGE REGISTERED
                </span>
              </div>

              <p className="text-xs leading-relaxed text-warm-grey font-light font-inter">
                Thank you for contacting Aura Interior Designs. Your spatial design callback schedule has been registered. An architect from our Pallikaranai studio will call you within 24 hours.
              </p>

              <button
                onClick={resetForm}
                className="mt-2 px-8 py-3 bg-matte-black text-warm-white text-[10px] uppercase tracking-widest font-semibold border border-matte-black hover:bg-transparent hover:text-matte-black transition-all duration-300 font-inter cursor-pointer"
              >
                Return to Studio
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
