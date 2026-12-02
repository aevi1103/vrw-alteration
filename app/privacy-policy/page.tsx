import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Layout } from "@/components/layout";
import { business } from "@/lib/data";

export const metadata: Metadata = {
  title: "Privacy Policy",
};

const Section = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="space-y-3">
    <h2 className="text-2xl font-bold tracking-tight text-ink">{title}</h2>
    {children}
  </section>
);

export default function PrivacyPolicyPage() {
  return (
    <Layout>
      <Header />
      <main className="flex-1">
        <div className="container max-w-3xl py-16 md:py-24">
          <h1 className="section-title mb-10">Privacy policy</h1>
          <div className="space-y-10 leading-relaxed text-ink/85 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-6">
            <p className="text-xl leading-relaxed">
              At VRW Alteration (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;), we are
              committed to protecting your privacy and ensuring the security of your personal
              information. This Privacy Policy outlines how we collect, use, and safeguard
              information when you interact with our alteration services and website. By accessing
              or using our services, you consent to the practices described in this Privacy Policy.
            </p>

            <Section title="Information We Collect">
              <p>
                We may collect the following types of information when you use our alteration
                services or visit our website:
              </p>
              <ul>
                <li>
                  Personal information, such as your name, contact details, and measurements, which
                  you provide voluntarily.
                </li>
                <li>Transaction and billing information for alteration services.</li>
                <li>
                  Automatically collected information, including your IP address, browser type, and
                  usage data, to enhance our website&apos;s performance and security.
                </li>
              </ul>
            </Section>

            <Section title="How We Use Your Information">
              <p>We use the information we collect for various purposes, including:</p>
              <ul>
                <li>Providing high-quality alteration services tailored to your preferences.</li>
                <li>Improving our website and user experience.</li>
                <li>Processing payments and managing your orders.</li>
                <li>
                  Communicating with you, including sending updates, appointment reminders, and
                  newsletters.
                </li>
              </ul>
            </Section>

            <Section title="Your Rights">
              <p>
                You have certain rights regarding your personal information, including the right to
                access, correct, or delete your data. To exercise these rights or if you have any
                questions or concerns about your data, please contact us at [your contact email or
                phone number].
              </p>
            </Section>

            <Section title="Data Security">
              <p>
                We take data security seriously and employ industry-standard measures to protect
                your information against unauthorized access or disclosure.
              </p>
            </Section>

            <Section title="Changes to This Privacy Policy">
              <p>
                We may update this Privacy Policy to reflect changes in our practices, services, or
                for legal and regulatory reasons. We will notify you of any material changes on our
                website.
              </p>
            </Section>

            <Section title="Contact Us">
              <p>
                If you have any questions or concerns about our Privacy Policy or data practices,
                please don&apos;t hesitate to contact us at {business.email} or {business.phone}.
              </p>
            </Section>
          </div>
        </div>
      </main>
      <Footer />
    </Layout>
  );
}
