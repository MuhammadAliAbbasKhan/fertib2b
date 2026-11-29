"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Building2, Mail, User } from "lucide-react";

export default function RegisterPage() {
  return (
    <div className="container mx-auto px-4 md:px-6 py-24 flex items-center justify-center min-h-[90vh]">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-2xl bg-white rounded-[2.5rem] border border-border p-12 shadow-2xl"
      >
        <div className="flex flex-col items-center text-center mb-12">
          <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white font-bold text-2xl mb-6">
            F
          </div>
          <h1 className="text-4xl font-bold text-primary mb-3">Apply for Access</h1>
          <p className="text-muted-foreground text-lg">Join the world's most trusted fertilizer B2B network</p>
        </div>

        <form className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-2">
            <label className="text-sm font-bold text-primary ml-1">Full Name</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
              <input 
                type="text" 
                placeholder="John Doe" 
                className="w-full pl-12 pr-4 py-4 rounded-xl border border-border focus:ring-2 focus:ring-accent outline-none transition-all"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-primary ml-1">Work Email</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
              <input 
                type="email" 
                placeholder="john@company.com" 
                className="w-full pl-12 pr-4 py-4 rounded-xl border border-border focus:ring-2 focus:ring-accent outline-none transition-all"
              />
            </div>
          </div>

          <div className="space-y-2 md:col-span-2">
            <label className="text-sm font-bold text-primary ml-1">Company Name</label>
            <div className="relative">
              <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
              <input 
                type="text" 
                placeholder="Global Agri Corp" 
                className="w-full pl-12 pr-4 py-4 rounded-xl border border-border focus:ring-2 focus:ring-accent outline-none transition-all"
              />
            </div>
          </div>

          <div className="md:col-span-2 space-y-4 pt-4">
            <button className="w-full bg-primary text-white py-5 rounded-2xl font-bold text-xl hover:bg-accent transition-all flex items-center justify-center gap-2 group shadow-lg">
              Submit Application
              <ArrowRight size={24} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <p className="text-xs text-center text-muted-foreground leading-relaxed">
              By submitting this form, you agree to our <Link href="/terms" className="underline font-medium">Terms of Service</Link> and <Link href="/privacy" className="underline font-medium">Privacy Policy</Link>. Our team will review your application within 24 hours.
            </p>
          </div>
        </form>

        <div className="mt-10 pt-8 border-t border-border text-center">
          <p className="text-muted-foreground">
            Already have an account?{" "}
            <Link href="/login" className="font-bold text-primary hover:text-accent">Sign In</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
