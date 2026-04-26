"use client";

import { useState } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState<string | null>(null);
  const [isSending, setIsSending] = useState(false);


  return (
    <div className="space-y-6">
        <form name="reservation" method="POST" data-netlify="true" className="space-y-4 bg-white/90 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/10">
          <input type="hidden" name="form-name" value="reservation" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <label className="block text-sm font-semibold text-gray-700">
            Name
            <input name="name" type="text" required className="mt-2 w-full rounded-2xl border border-gray-200 px-4 py-3 text-gray-900 focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-200" />
          </label>
          <label className="block text-sm font-semibold text-gray-700">
            Email
            <input name="email" type="email" required className="mt-2 w-full rounded-2xl border border-gray-200 px-4 py-3 text-gray-900 focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-200" />
          </label>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <label className="block text-sm font-semibold text-gray-700">
            Phone
            <input name="phone" type="tel" className="mt-2 w-full rounded-2xl border border-gray-200 px-4 py-3 text-gray-900 focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-200" />
          </label>
          <label className="block text-sm font-semibold text-gray-700">
            Date
            <input name="date" type="date" required className="mt-2 w-full rounded-2xl border border-gray-200 px-4 py-3 text-gray-900 focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-200" />
          </label>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <label className="block text-sm font-semibold text-gray-700">
            Time
            <select name="time" required className="mt-2 w-full rounded-2xl border border-gray-200 px-4 py-3 text-gray-900 focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-200">
              <option value="">Select a time</option>
              <option value="17:00">5:00 PM</option>
              <option value="18:00">6:00 PM</option>
              <option value="19:00">7:00 PM</option>
              <option value="20:00">8:00 PM</option>
              <option value="21:00">9:00 PM</option>
            </select>
          </label>
          <label className="block text-sm font-semibold text-gray-700">
            Guests
            <select name="guests" required className="mt-2 w-full rounded-2xl border border-gray-200 px-4 py-3 text-gray-900 focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-200">
              <option value="">Select guests</option>
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
              <option value="6+">6+</option>
            </select>
          </label>
        </div>

        <label className="block text-sm font-semibold text-gray-700">
          Special Requests
          <textarea name="message" rows={4} className="mt-2 w-full rounded-2xl border border-gray-200 px-4 py-3 text-gray-900 focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-200" />
        </label>

          <button type="submit" className="w-full rounded-full bg-gradient-to-r from-amber-400 to-rose-500 px-6 py-4 text-base font-semibold text-black shadow-xl shadow-amber-500/20 transition hover:scale-[1.01] hover:brightness-110">
            Reserve My Table
          </button>
      </form>

      {status ? (
        <div className="rounded-3xl border border-amber-200/50 bg-amber-50/80 p-4 text-sm text-gray-700 shadow-inner shadow-amber-100/60">
          {status}
        </div>
      ) : null}
    </div>
  );
}
