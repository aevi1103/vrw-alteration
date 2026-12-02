import { Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { business } from "@/lib/data";
import { AnimatedComponent } from "./animated-component";

const telHref = `tel:+1${business.phone.replace(/\D/g, "")}`;

/** Opens the visitor's default email app with the subject line filled in. */
const mailHref = `${business.emailHref}?subject=${encodeURIComponent("Alteration question")}`;

const CONTACT_DETAILS = [
  { label: "Phone", icon: Phone, value: <a href={telHref}>{business.phone}</a> },
  { label: "Email", icon: Mail, value: <a href={mailHref}>{business.email}</a> },
  { label: "Location", icon: MapPin, value: business.location },
];

export function Contact() {
  return (
    <div className="relative grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-5">
        <h2 className="section-title text-white">Get in touch</h2>
        <p className="mt-5 max-w-md text-lg leading-relaxed text-white/75">
          Ask about a job, get a quote, or set up a fitting. Send an email or give us a call.
        </p>

        <dl className="mt-10 space-y-6">
          {CONTACT_DETAILS.map(({ label, icon: Icon, value }) => (
            <div key={label} className="flex items-center gap-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-yellow text-ink">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <div>
                <dt className="text-sm text-white/60">{label}</dt>
                <dd className="text-lg font-semibold [&_a]:underline-offset-4 hover:[&_a]:underline">
                  {value}
                </dd>
              </div>
            </div>
          ))}
        </dl>
      </div>

      <AnimatedComponent className="lg:col-span-7">
        <div className="rounded-2xl bg-white p-8 text-ink shadow-2xl shadow-black/30 sm:p-12">
          <h3 className="text-3xl font-extrabold tracking-tight">Send us an email</h3>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-muted-foreground">
            Tell us what you&apos;d like altered or repaired. A photo of the garment helps us give
            you a quicker answer.
          </p>
          <Button asChild variant="ink" size="xl" className="mt-8 w-full sm:w-auto">
            <a href={mailHref}>
              <Mail />
              Email us
            </a>
          </Button>
          <p className="mt-5 text-muted-foreground">
            Prefer to talk?{" "}
            <a
              href={telHref}
              className="font-semibold text-ink underline underline-offset-4 hover:text-brand-teal"
            >
              Call {business.phone}
            </a>
          </p>
        </div>
      </AnimatedComponent>
    </div>
  );
}
