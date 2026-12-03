"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { X, ChevronDown } from "lucide-react";

type Item = { id: string; name: string; qty: number; price: number };

export default function Checkout({ items, onClose }: { items: Item[]; onClose: () => void }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [confirmEmail, setConfirmEmail] = useState("");
  const [card, setCard] = useState("");
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const total = items.reduce((sum, i) => sum + i.qty * i.price, 0);
  const isValid = email.includes("@") && email === confirmEmail && card.length === 16;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const res = await fetch("/api/checkout", { method: "POST", body: JSON.stringify({ email, card }) });
    setLoading(false);
    if (!res.ok) {
      toast.error("Errore");
      return;
    }
    router.push("/grazie");
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white rounded-2xl p-8 w-[480px]">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Checkout</h2>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded">
            <X size={16} />
          </button>
        </div>

        <div onClick={() => router.push("/carrello")} className="text-sm text-blue-600 mb-4 cursor-pointer">
          Torna al carrello
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm font-medium">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 text-sm outline-none"
            />
          </div>
          <div>
            <label className="text-sm font-medium">Conferma email</label>
            <input
              type="email"
              value={confirmEmail}
              onChange={(e) => setConfirmEmail(e.target.value)}
              onPaste={(e) => e.preventDefault()}
              className="w-full border rounded-lg px-3 py-2 text-sm outline-none"
            />
          </div>
          <input
            placeholder="Numero carta"
            value={card}
            onChange={(e) => setCard(e.target.value.replace(/\D/g, ""))}
            maxLength={16}
            className="w-full border rounded-lg px-3 py-2 text-sm outline-none"
          />
          <p className="text-xs text-[#999999]">I tuoi dati sono protetti con crittografia SSL di livello bancario.</p>

          <button type="button" onClick={() => setOpen(!open)} className="flex items-center gap-2 text-sm">
            Riepilogo ordine <ChevronDown size={14} />
          </button>
          <motion.div animate={{ height: open ? "auto" : 0 }} transition={{ duration: 0.6 }} className="overflow-hidden">
            {items.map((i) => (
              <div key={i.id} className="flex justify-between text-sm py-1">
                <span>{i.name} x{i.qty}</span>
                <span>{"€" + (i.qty * i.price).toFixed(2)}</span>
              </div>
            ))}
          </motion.div>

          <div className="flex justify-between font-semibold">
            <span>Totale</span>
            <span>{"€" + total.toFixed(2)}</span>
          </div>

          <button
            type="submit"
            disabled={!isValid}
            className="w-full bg-indigo-600 text-white rounded-lg py-3 transition-all hover:scale-105 disabled:opacity-40"
          >
            {loading ? "Elaborazione..." : "Invia"}
          </button>
        </form>
      </div>
    </div>
  );
}
