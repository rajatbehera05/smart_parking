"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { User, Mail, Phone, MapPin, Globe, Compass } from "lucide-react";

export interface PersonalInfoData {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  country: string;
  zipCode: string;
}

interface PersonalInfoFormProps {
  data: PersonalInfoData;
  isEditing: boolean;
  onChange: (field: keyof PersonalInfoData, value: string) => void;
}

export function PersonalInfoForm({ data, isEditing, onChange }: PersonalInfoFormProps) {
  const inputClass = (icon: boolean = false) => `
    w-full rounded-xl border px-3 py-2.5 text-sm transition-all duration-200 outline-none
    ${icon ? "pl-10" : "pl-3"}
    ${isEditing 
      ? "bg-slate-950/40 border-slate-700 text-white focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20" 
      : "bg-slate-950/10 border-slate-800/60 text-slate-300 cursor-not-allowed opacity-90"
    }
  `;

  return (
    <Card className="border border-slate-800 bg-slate-900/60 backdrop-blur-md rounded-2xl">
      <CardHeader>
        <CardTitle className="text-lg font-bold text-white flex items-center gap-2">
          <User className="h-5 w-5 text-cyan-400" />
          Personal Information
        </CardTitle>
        <CardDescription className="text-slate-400">
          Update your public profile details and contact details.
        </CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Full Name */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">Full Name</label>
            <div className="relative">
              <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
              <input
                type="text"
                value={data.name}
                onChange={(e) => onChange("name", e.target.value)}
                disabled={!isEditing}
                className={inputClass(true)}
                placeholder="John Doe"
              />
            </div>
          </div>

          {/* Email */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
              <input
                type="email"
                value={data.email}
                onChange={(e) => onChange("email", e.target.value)}
                disabled={!isEditing}
                className={inputClass(true)}
                placeholder="john.doe@example.com"
              />
            </div>
          </div>

          {/* Phone */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">Phone Number</label>
            <div className="relative">
              <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
              <input
                type="tel"
                value={data.phone}
                onChange={(e) => onChange("phone", e.target.value)}
                disabled={!isEditing}
                className={inputClass(true)}
                placeholder="+1 (555) 000-0000"
              />
            </div>
          </div>

          {/* Address */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">Street Address</label>
            <div className="relative">
              <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
              <input
                type="text"
                value={data.address}
                onChange={(e) => onChange("address", e.target.value)}
                disabled={!isEditing}
                className={inputClass(true)}
                placeholder="123 Park Ave"
              />
            </div>
          </div>

          {/* City */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">City</label>
            <div className="relative">
              <Compass className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
              <input
                type="text"
                value={data.city}
                onChange={(e) => onChange("city", e.target.value)}
                disabled={!isEditing}
                className={inputClass(true)}
                placeholder="New York"
              />
            </div>
          </div>

          {/* State */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">State / Province</label>
            <div className="relative">
              <Compass className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
              <input
                type="text"
                value={data.state}
                onChange={(e) => onChange("state", e.target.value)}
                disabled={!isEditing}
                className={inputClass(true)}
                placeholder="NY"
              />
            </div>
          </div>

          {/* Country */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">Country</label>
            <div className="relative">
              <Globe className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
              <input
                type="text"
                value={data.country}
                onChange={(e) => onChange("country", e.target.value)}
                disabled={!isEditing}
                className={inputClass(true)}
                placeholder="United States"
              />
            </div>
          </div>

          {/* Zip Code */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">Zip / Postal Code</label>
            <div className="relative">
              <Compass className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
              <input
                type="text"
                value={data.zipCode}
                onChange={(e) => onChange("zipCode", e.target.value)}
                disabled={!isEditing}
                className={inputClass(true)}
                placeholder="10001"
              />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
