import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { motion } from "motion/react";
import { forwardRef, useState } from "react";
import { useSubmitInquiry } from "../hooks/useQueries";

interface FormData {
  name: string;
  company: string;
  email: string;
  productInterest: string;
  message: string;
}

const initialForm: FormData = {
  name: "",
  company: "",
  email: "",
  productInterest: "",
  message: "",
};

const ContactSection = forwardRef<HTMLElement>((_, ref) => {
  const [form, setForm] = useState<FormData>(initialForm);
  const {
    mutate: submitInquiry,
    isPending,
    isSuccess,
    isError,
  } = useSubmitInquiry();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitInquiry(form, {
      onSuccess: () => {
        setForm(initialForm);
      },
    });
  };

  const update =
    (field: keyof FormData) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((prev) => ({ ...prev, [field]: e.target.value }));

  return (
    <section
      ref={ref}
      id="contact"
      className="py-24 bg-background relative overflow-hidden"
    >
      {/* Decorative background */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: info */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block text-gold-500 text-sm font-heading font-semibold tracking-[0.2em] uppercase mb-4">
              Contact Us
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground leading-tight mb-5">
              Ready to Trade?
              <br />
              <span className="text-gold-500">Let's Talk.</span>
            </h2>
            <p className="text-muted-foreground text-base leading-relaxed mb-10">
              Whether you're looking to import premium sports equipment or
              export to new markets, our trade specialists are ready to build a
              solution tailored to your needs.
            </p>

            {/* Contact details */}
            <div className="flex flex-col gap-5">
              {[
                {
                  icon: Mail,
                  label: "Email",
                  value: "trade@svaansports.com",
                },
                {
                  icon: Phone,
                  label: "Phone",
                  value: "+1 (800) 792-2600",
                },
                {
                  icon: MapPin,
                  label: "HQ",
                  value:
                    "Dubai, UAE — with offices in Frankfurt, Singapore & New York",
                },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-navy-900 flex items-center justify-center flex-shrink-0">
                    <item.icon size={16} className="text-gold-500" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground uppercase tracking-wider mb-0.5">
                      {item.label}
                    </div>
                    <div className="text-foreground text-sm font-medium">
                      {item.value}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="bg-card border border-border rounded-2xl p-8 shadow-xs">
              {isSuccess ? (
                <div
                  data-ocid="contact.success_state"
                  className="flex flex-col items-center justify-center py-12 text-center gap-4"
                >
                  <CheckCircle2 size={48} className="text-green-500" />
                  <h3 className="font-heading text-xl font-bold text-foreground">
                    Inquiry Sent!
                  </h3>
                  <p className="text-muted-foreground text-sm max-w-xs">
                    Thank you for reaching out. Our trade team will contact you
                    within 24 business hours.
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setForm(initialForm)}
                    className="mt-2"
                  >
                    Send Another
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div>
                    <h3 className="font-heading text-xl font-bold text-foreground mb-1">
                      Send an Inquiry
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      Fill out the form and we'll get back to you promptly.
                    </p>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <Label
                        htmlFor="contact-name"
                        className="text-xs font-semibold uppercase tracking-wide text-muted-foreground"
                      >
                        Full Name *
                      </Label>
                      <Input
                        id="contact-name"
                        data-ocid="contact.name_input"
                        placeholder="John Smith"
                        value={form.name}
                        onChange={update("name")}
                        required
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <Label
                        htmlFor="contact-company"
                        className="text-xs font-semibold uppercase tracking-wide text-muted-foreground"
                      >
                        Company
                      </Label>
                      <Input
                        id="contact-company"
                        data-ocid="contact.company_input"
                        placeholder="Acme Sports Ltd."
                        value={form.company}
                        onChange={update("company")}
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <Label
                      htmlFor="contact-email"
                      className="text-xs font-semibold uppercase tracking-wide text-muted-foreground"
                    >
                      Email Address *
                    </Label>
                    <Input
                      id="contact-email"
                      data-ocid="contact.email_input"
                      type="email"
                      placeholder="you@company.com"
                      value={form.email}
                      onChange={update("email")}
                      required
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <Label
                      htmlFor="contact-product"
                      className="text-xs font-semibold uppercase tracking-wide text-muted-foreground"
                    >
                      Product Interest
                    </Label>
                    <Input
                      id="contact-product"
                      data-ocid="contact.product_input"
                      placeholder="e.g. Football, Tennis Rackets, Gym Equipment…"
                      value={form.productInterest}
                      onChange={update("productInterest")}
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <Label
                      htmlFor="contact-message"
                      className="text-xs font-semibold uppercase tracking-wide text-muted-foreground"
                    >
                      Message *
                    </Label>
                    <Textarea
                      id="contact-message"
                      data-ocid="contact.textarea"
                      placeholder="Tell us about your requirements — volumes, destinations, timeline…"
                      value={form.message}
                      onChange={update("message")}
                      rows={4}
                      required
                      className="resize-none"
                    />
                  </div>

                  {isError && (
                    <div
                      data-ocid="contact.error_state"
                      className="flex items-center gap-2 text-sm text-destructive bg-destructive/10 border border-destructive/20 rounded-lg px-4 py-3"
                    >
                      <AlertCircle size={16} />
                      <span>
                        Something went wrong. Please try again or email us
                        directly.
                      </span>
                    </div>
                  )}

                  <Button
                    type="submit"
                    data-ocid="contact.submit_button"
                    disabled={isPending}
                    className="w-full bg-navy-900 hover:bg-navy-800 text-white font-semibold tracking-wide"
                    size="lg"
                  >
                    {isPending ? (
                      <>
                        <Loader2
                          data-ocid="contact.loading_state"
                          size={16}
                          className="mr-2 animate-spin"
                        />
                        Sending…
                      </>
                    ) : (
                      "Submit Inquiry"
                    )}
                  </Button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
});

ContactSection.displayName = "ContactSection";
export default ContactSection;
