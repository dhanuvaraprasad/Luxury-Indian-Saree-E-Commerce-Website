import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { api, getErrorMessage } from "@/lib/api";

const currentYear = new Date().getFullYear();

export function Footer() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  return (
    <footer className="bg-charcoal text-ivory">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:grid-cols-[1.2fr_1fr] md:px-8">
        <div>
          <p className="label text-gold">Atelier notes</p>
          <h2 className="font-display mt-4 max-w-xl text-4xl md:text-6xl">
            Be the First to Discover What We Weave Next.
          </h2>
          <form
            className="mt-8 flex max-w-lg border border-gold/40"
            onSubmit={async (e) => {
              e.preventDefault();
              setError("");
              setSending(true);
              try {
                await api.post("/newsletter", { email });
                setDone(true);
                setEmail("");
              } catch (err) {
                setError(getErrorMessage(err, "Please try again in a moment."));
              } finally {
                setSending(false);
              }
            }}
          >
            <label className="sr-only" htmlFor="nl-email">
              Email
            </label>
            <input
              id="nl-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email"
              className="min-w-0 flex-1 bg-transparent px-4 py-3 text-sm outline-none placeholder:text-ivory/40"
            />
            <Button type="submit" disabled={sending || done}>{done ? "You’re on the list" : sending ? "Joining…" : "Subscribe"}</Button>
          </form>
          <p aria-live="polite" className="mt-3 min-h-5 text-xs text-gold">{error || (done ? "Thank you. The next atelier note will find you here." : "")}</p>
        </div>
        <div className="grid grid-cols-2 gap-8 text-sm text-ivory/70">
          <div>
            <p className="label mb-4 text-gold">Navigate</p>
            <ul className="space-y-2">
              <li><Link to="/sarees">Sarees</Link></li>
              <li><Link to="/collections">Collections</Link></li>
              <li><Link to="/bridal">Bridal</Link></li>
              <li><Link to="/our-story">Our Story</Link></li>
            </ul>
          </div>
          <div>
            <p className="label mb-4 text-gold">Maison</p>
            <ul className="space-y-2">
              <li><Link to="/support">Customer support</Link></li>
              <li><Link to="/shipping">Shipping and returns</Link></li>
              <li><Link to="/privacy">Privacy policy</Link></li>
              <li>
                <a href="https://instagram.com" target="_blank" rel="noreferrer">
                  Instagram
                </a>
              </li>
              <li>
                <a href="https://pinterest.com" target="_blank" rel="noreferrer">
                  Pinterest
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="flex flex-col items-center justify-between gap-3 border-t border-ivory/10 px-8 py-6 text-xs tracking-[0.2em] uppercase md:flex-row">
        <p className="font-display text-2xl tracking-[0.3em]">VASARA</p>
        <p className="text-ivory/50">Tradition woven into tomorrow · {currentYear}</p>
      </div>
    </footer>
  );
}
