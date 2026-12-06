import { Mail } from "lucide-react";

export default function Newsletter() {
  return (
    <section className="newsletter" aria-labelledby="newsletter-title">
      <div className="newsletter-heading">
        <Mail size={33} strokeWidth={1.4} aria-hidden="true" />
        <div>
          <h2 id="newsletter-title">Stay in the Loop</h2>
          <p>Get exclusive offers, new arrivals and more.</p>
        </div>
      </div>
      <div className="newsletter-field" aria-hidden="true">
        <span>Enter your email address</span>
        <span className="button">Subscribe</span>
      </div>
    </section>
  );
}
