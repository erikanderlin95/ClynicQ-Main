import { useMarketingConsent } from "@/components/MarketingConsent";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, ArrowRight, CheckCircle2, CalendarX } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { z } from "zod";
import { toast } from "sonner";

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.521.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.521-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.521.074-.797.372-.275.298-1.052 1.028-1.052 2.509 0 1.481 1.079 2.909 1.23 3.108.149.198 2.146 3.273 5.199 4.588.725.312 1.291.499 1.732.638.728.23 1.391.198 1.916.126.585-.08 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.999-3.645-.237-.374a9.86 9.86 0 01-1.511-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const TEAL = "hsl(var(--ai-cyan))";

type FeaturedTalk = {
  title: string;
  desc: string;
  date: string;
  time: string;
  image: string;
  partner?: string;
};

const featuredTalks: FeaturedTalk[] = [];

const reserveSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { message: "Please enter your full name" })
    .max(80, { message: "Name must be less than 80 characters" }),
  phone: z
    .string()
    .trim()
    .min(8, { message: "Phone number must be at least 8 digits" })
    .max(15, { message: "Phone number must be less than 15 digits" })
    .regex(/^[0-9+\-\s()]+$/, { message: "Invalid phone number format" }),
  email: z
    .string()
    .trim()
    .email({ message: "Invalid email address" })
    .max(255)
    .optional()
    .or(z.literal("")),
  attendees: z
    .string()
    .trim()
    .regex(/^[1-9][0-9]?$/, { message: "Enter a number between 1 and 99" }),
  notes: z
    .string()
    .trim()
    .max(300, { message: "Notes must be less than 300 characters" })
    .optional()
    .or(z.literal("")),
});

const hostSchema = z.object({
  orgName: z
    .string()
    .trim()
    .min(2, { message: "Please enter your organisation name" })
    .max(120, { message: "Organisation name must be less than 120 characters" }),
  contactName: z
    .string()
    .trim()
    .min(2, { message: "Please enter the contact person's name" })
    .max(80, { message: "Name must be less than 80 characters" }),
  phone: z
    .string()
    .trim()
    .min(8, { message: "Phone number must be at least 8 digits" })
    .max(15, { message: "Phone number must be less than 15 digits" })
    .regex(/^[0-9+\-\s()]+$/, { message: "Invalid phone number format" }),
  email: z
    .string()
    .trim()
    .email({ message: "Invalid email address" })
    .max(255),
  topic: z
    .string()
    .trim()
    .min(2, { message: "Please share the talk topic or area of expertise" })
    .max(150, { message: "Topic must be less than 150 characters" }),
  audienceSize: z
    .string()
    .trim()
    .regex(/^[1-9][0-9]{0,4}$/, { message: "Enter an audience size between 1 and 99999" }),
  notes: z
    .string()
    .trim()
    .max(500, { message: "Notes must be less than 500 characters" })
    .optional()
    .or(z.literal("")),
});

export const WellnessTalks = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const marketing = useMarketingConsent("event_reservation");
  const [activeTalk, setActiveTalk] = useState<FeaturedTalk | null>(null);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    attendees: "1",
    notes: "",
  });
  const [reservePdpaConsent, setReservePdpaConsent] = useState(false);

  const [hostOpen, setHostOpen] = useState(false);
  const [hostSubmitted, setHostSubmitted] = useState(false);
  const [hostForm, setHostForm] = useState({
    orgName: "",
    contactName: "",
    phone: "",
    email: "",
    topic: "",
    audienceSize: "",
    notes: "",
  });
  const hostMarketing = useMarketingConsent("talk_host");
  const [hostPdpaConsent, setHostPdpaConsent] = useState(false);

  const openReserve = (talk: FeaturedTalk) => {
    setActiveTalk(talk);
    setSubmitted(false);
    marketing.reset();
    setForm({ name: "", phone: "", email: "", attendees: "1", notes: "" });
    setReservePdpaConsent(false);
    setOpen(true);
  };

  const openHost = () => {
    setHostSubmitted(false);
    hostMarketing.reset();
    setHostForm({
      orgName: "",
      contactName: "",
      phone: "",
      email: "",
      topic: "",
      audienceSize: "",
      notes: "",
    });
    setHostPdpaConsent(false);
    setHostOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = reserveSchema.safeParse(form);
    if (!result.success) {
      toast.error(result.error.issues[0].message);
      return;
    }
    if (!reservePdpaConsent) {
      toast.error("Please provide consent to proceed");
      return;
    }
    await marketing.save(form.phone, form.email || undefined);
    setSubmitted(true);
    toast.success("Reservation request received");
  };

  const handleHostSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = hostSchema.safeParse(hostForm);
    if (!result.success) {
      toast.error(result.error.issues[0].message);
      return;
    }
    if (!hostPdpaConsent) {
      toast.error("Please provide consent to proceed");
      return;
    }
    await hostMarketing.save(hostForm.phone, hostForm.email || undefined);
    setHostSubmitted(true);
    toast.success("Request received");
  };

  return (
    <section id="wellness-talks" className="pt-4 pb-4 md:pt-5 md:pb-6 bg-gradient-to-b from-background via-secondary/20 to-background border-t border-border/30">
      <div className="container px-4 md:px-6">
        <div className="text-center mb-4 md:mb-5 max-w-2xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold leading-snug text-foreground">
            {t("communityCare.events.title")}
          </h2>
        </div>

        <div className="max-w-md mx-auto grid grid-cols-1 gap-4 md:gap-5">
          {featuredTalks.length === 0 ? (
            <div
              className="rounded-2xl p-4 md:p-5 text-center flex flex-col items-center justify-center w-full"
              style={{
                background: `linear-gradient(135deg, hsl(var(--ai-cyan) / 0.06), hsl(var(--ai-cyan) / 0.02))`,
                border: `1px dashed hsl(var(--ai-cyan) / 0.35)`,
              }}
            >
              <div
                className="h-9 w-9 rounded-xl flex items-center justify-center mb-2"
                style={{ background: `hsl(var(--ai-cyan) / 0.12)` }}
              >
                <CalendarX className="h-5 w-5" style={{ color: TEAL }} strokeWidth={2} />
              </div>
              <h3 className="text-base md:text-lg font-semibold text-foreground mb-1 leading-snug">
                {t("communityCare.events.emptyTitle")}
              </h3>
              <p className="text-[12.5px] md:text-[13px] text-muted-foreground max-w-md leading-snug">
                {t("communityCare.events.emptyBody")}
              </p>
            </div>
          ) : (
            (() => {
              const talk = featuredTalks[0];
              return (
                <div
                  className="group relative rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                  style={{
                    background: "hsl(var(--card))",
                    border: `1px solid hsl(var(--ai-cyan) / 0.28)`,
                    boxShadow: "0 4px 20px -8px hsl(var(--ai-cyan) / 0.18)",
                  }}
                >
                  <div className="relative w-full overflow-hidden bg-muted">
                    <img
                      src={talk.image}
                      alt={talk.title}
                      className="block w-full h-auto"
                      loading="lazy"
                    />
                    <span
                      className="absolute top-3 left-3 text-[10.5px] font-bold tracking-[0.14em] uppercase px-2.5 py-1 rounded-full shadow-md"
                      style={{ color: "#fff", background: TEAL }}
                    >
                      Featured Partner
                    </span>
                  </div>

                  <div className="p-6 md:p-7">
                    <h3 className="text-lg md:text-xl font-semibold text-foreground mb-2 leading-snug">
                      {talk.title}
                    </h3>
                    <p className="text-[13.5px] text-muted-foreground leading-snug mb-4">
                      {talk.desc}
                    </p>

                    <div className="flex flex-wrap gap-x-4 gap-y-2 mb-5 text-[12.5px] text-foreground/80">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5" style={{ color: TEAL }} />
                        {talk.date}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5" style={{ color: TEAL }} />
                        {talk.time}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-3 flex-wrap">
                      <Button
                        className="gap-2 font-semibold shadow-sm hover:shadow-md transition-all"
                        style={{ background: TEAL, color: "#fff" }}
                        onClick={() => openReserve(talk)}
                      >
                        Reserve a Slot
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                      {talk.partner && (
                        <span className="text-[11.5px] text-muted-foreground">
                          by <span className="font-medium text-foreground">{talk.partner}</span>
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })()
          )}
        </div>

        <div className="max-w-2xl mx-auto mt-4 flex flex-col sm:flex-row gap-2.5 items-stretch sm:items-center justify-center">
          <Button
            asChild
            className="gap-2 font-semibold shadow-sm hover:shadow-md transition-all"
            style={{ background: "#25D366", color: "#fff", borderColor: "#25D366" }}
          >
            <a
              href="https://wa.me/6592206418"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Enquire on WhatsApp"
            >
              Enquire
              <WhatsAppIcon className="h-4 w-4" />
            </a>
          </Button>
          <Button
            className="font-semibold shadow-sm hover:shadow-md transition-all"
            style={{ background: TEAL, color: "#fff" }}
            onClick={openHost}
          >
            Host a Talk with Us
          </Button>
        </div>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-[460px]">
          {submitted ? (
            <div className="py-6 text-center space-y-3">
              <CheckCircle2 className="h-12 w-12 mx-auto" style={{ color: TEAL }} />
              <h3 className="text-xl font-semibold text-foreground">Reservation received</h3>
              <p className="text-sm text-muted-foreground">
                We've noted your reservation for{" "}
                <span className="font-medium text-foreground">{activeTalk?.title}</span>. We'll
                contact you with confirmation details.
              </p>
              <Button onClick={() => setOpen(false)} className="mt-2" style={{ background: TEAL, color: "#fff" }}>
                Done
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <DialogHeader>
                <DialogTitle>Reserve your slot</DialogTitle>
                <DialogDescription>
                  {activeTalk?.title} — {activeTalk?.date}, {activeTalk?.time}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-3 py-4">
                <div className="space-y-1.5">
                  <Label htmlFor="rt-name">Full Name *</Label>
                  <Input
                    id="rt-name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    maxLength={80}
                    placeholder="Your full name"
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="rt-phone">Mobile Number *</Label>
                  <Input
                    id="rt-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    maxLength={15}
                    placeholder="+65 9123 4567"
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="rt-email">Email (optional)</Label>
                  <Input
                    id="rt-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    maxLength={255}
                    placeholder="you@example.com"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="rt-attendees">Number of attendees *</Label>
                  <Input
                    id="rt-attendees"
                    type="number"
                    min={1}
                    max={99}
                    value={form.attendees}
                    onChange={(e) => setForm({ ...form, attendees: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="rt-notes">Notes (optional)</Label>
                  <Textarea
                    id="rt-notes"
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    maxLength={300}
                    placeholder="Any questions or special requests?"
                    rows={3}
                  />
                </div>

                <div className="flex items-start gap-2 pt-1">
                  <Checkbox
                    id="rt-pdpa-consent"
                    checked={reservePdpaConsent}
                    onCheckedChange={(checked) => setReservePdpaConsent(checked === true)}
                    className="mt-0.5"
                  />
                  <Label htmlFor="rt-pdpa-consent" className="text-[11px] text-foreground font-medium cursor-pointer leading-snug">
                    I consent to my personal data being collected and used by ClynicQ to facilitate queue management and appointment coordination, and shared with the selected clinic and partner for my visit. I understand how my data is handled as described in the{" "}
                    <a href="/privacy" target="_blank" rel="noopener noreferrer" className="underline text-primary">
                      Privacy Policy
                    </a>.
                  </Label>
                </div>
              </div>

              {marketing.field}
              <DialogFooter className="gap-2">
                <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" disabled={!reservePdpaConsent} style={{ background: TEAL, color: "#fff" }}>
                  Reserve Slot
                </Button>
              </DialogFooter>
            </form>
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={hostOpen} onOpenChange={setHostOpen}>
        <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto">
          {hostSubmitted ? (
            <div className="py-6 text-center space-y-3">
              <CheckCircle2 className="h-12 w-12 mx-auto" style={{ color: TEAL }} />
              <h3 className="text-xl font-semibold text-foreground">Request received</h3>
              <p className="text-sm text-muted-foreground">
                Thanks for your interest in hosting a talk with ClynicQ. Our team will reach out shortly to discuss next steps.
              </p>
              <Button onClick={() => setHostOpen(false)} className="mt-2" style={{ background: TEAL, color: "#fff" }}>
                Done
              </Button>
            </div>
          ) : (
            <form onSubmit={handleHostSubmit}>
              <DialogHeader>
                <DialogTitle>Host a Talk with Us</DialogTitle>
                <DialogDescription>
                  Tell us about your organisation and the talk you'd like to deliver.
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-3 py-4">
                <div className="space-y-1.5">
                  <Label htmlFor="ht-org">Organisation Name *</Label>
                  <Input
                    id="ht-org"
                    value={hostForm.orgName}
                    onChange={(e) => setHostForm({ ...hostForm, orgName: e.target.value })}
                    maxLength={120}
                    placeholder="e.g. Wellness Partners Pte Ltd"
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="ht-contact">Contact Person *</Label>
                  <Input
                    id="ht-contact"
                    value={hostForm.contactName}
                    onChange={(e) => setHostForm({ ...hostForm, contactName: e.target.value })}
                    maxLength={80}
                    placeholder="Your full name"
                    required
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label htmlFor="ht-phone">Mobile Number *</Label>
                    <Input
                      id="ht-phone"
                      type="tel"
                      value={hostForm.phone}
                      onChange={(e) => setHostForm({ ...hostForm, phone: e.target.value })}
                      maxLength={15}
                      placeholder="+65 9123 4567"
                      required
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="ht-email">Email *</Label>
                    <Input
                      id="ht-email"
                      type="email"
                      value={hostForm.email}
                      onChange={(e) => setHostForm({ ...hostForm, email: e.target.value })}
                      maxLength={255}
                      placeholder="you@example.com"
                      required
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="ht-topic">Talk Topic / Expertise *</Label>
                  <Input
                    id="ht-topic"
                    value={hostForm.topic}
                    onChange={(e) => setHostForm({ ...hostForm, topic: e.target.value })}
                    maxLength={150}
                    placeholder="e.g. Stress management, TCM wellness"
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="ht-audience">Expected Audience Size *</Label>
                  <Input
                    id="ht-audience"
                    type="number"
                    min={1}
                    max={99999}
                    value={hostForm.audienceSize}
                    onChange={(e) => setHostForm({ ...hostForm, audienceSize: e.target.value })}
                    placeholder="e.g. 30"
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="ht-notes">Notes (optional)</Label>
                  <Textarea
                    id="ht-notes"
                    value={hostForm.notes}
                    onChange={(e) => setHostForm({ ...hostForm, notes: e.target.value })}
                    maxLength={500}
                    placeholder="Preferred dates, format (online / in-person), or anything else."
                    rows={3}
                  />
                </div>

                <div className="flex items-start gap-2 pt-1">
                  <Checkbox
                    id="ht-pdpa-consent"
                    checked={hostPdpaConsent}
                    onCheckedChange={(checked) => setHostPdpaConsent(checked === true)}
                    className="mt-0.5"
                  />
                  <Label htmlFor="ht-pdpa-consent" className="text-[11px] text-foreground font-medium cursor-pointer leading-snug">
                    I consent to my personal data being collected and used by ClynicQ to process my request, including clinic listing, partnership coordination, and related communications. My information may be used for follow-up and operational purposes. I understand how my data is handled as described in the{" "}
                    <a href="/privacy" target="_blank" rel="noopener noreferrer" className="underline text-primary">
                      Privacy Policy
                    </a>.
                  </Label>
                </div>
              </div>

              {hostMarketing.field}
              <p className="text-sm font-bold text-muted-foreground text-center px-2 pb-3 pt-3">
                Submissions are reviewed. Selected talks may be featured on the platform. Featured placements are chargeable.
              </p>

              <DialogFooter className="gap-2">
                <Button type="button" variant="outline" onClick={() => setHostOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" disabled={!hostPdpaConsent} style={{ background: TEAL, color: "#fff" }}>
                  Submit Request
                </Button>
              </DialogFooter>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};
