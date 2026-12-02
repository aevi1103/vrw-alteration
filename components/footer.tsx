import { business } from "@/lib/data";

export function Footer() {
  return (
    <footer className="bg-ink py-10 text-sm text-white/70">
      <div className="container">
        <p>
          &copy; {new Date().getFullYear()} {business.name}, {business.location}
        </p>
      </div>
    </footer>
  );
}
