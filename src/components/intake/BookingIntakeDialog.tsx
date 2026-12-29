import { useMarketingConsent } from "@/components/MarketingConsent";
import { appendMarketingToWhatsApp } from "@/lib/marketingConsent";
import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { CheckCircle, Copy, Calendar } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

const sanitizeMobileNumber = (mobile: string): string => {
  const hasPlus = mobile.trim().startsWith("+");
  const digitsOnly = mobile.replace(/\D/g, "");
  return hasPlus ? `+${digitsOnly}` : digitsOnly;
};

const isValidMobileNumber = (mobile: string): boolean => {
  const sanitized = sanitizeMobileNumber(mobile);
  return /^\+?[0-9]{8,15}$/.test(sanitized);
};

interface BookingIntakeDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  clinicId: string;
  clinicName: string;
  /** Optional doctor preselect — sent in notes */
  doctorName?: string;
  /** Force the redirect to WhatsApp (for the WhatsApp CTA) */
  preferWhatsApp?: boolean;
}

export const BookingIntakeDialog = ({
  open,
  onOpenChange,
  clinicId,
  clinicName,
  doctorName,
  preferWhatsApp = false,
}: BookingIntakeDialogProps) => {
  const [leadName, setLeadName] = useState("");
  const [leadMobile, setLeadMobile] = useState("");
  const [leadPrefDate, setLeadPrefDate] = useState("");
  const [leadPrefTime, setLeadPrefTime] = useState("");
  const [leadNotes, setLeadNotes] = useState("");
  const [leadDisclaimerAgreed, setLeadDisclaimerAgreed] = useState(false);
  const [leadPdpaConsent, setLeadPdpaConsent] = useState(false);
  const [leadSubmitting, setLeadSubmitting] = useState(false);
  const marketing = useMarketingConsent("booking_profile");

  const [showBookingConfirm, setShowBookingConfirm] = useState(false);
  const [bookingCaseId, setBookingCaseId] = useState("");
  const [bookingRedirectUrl, setBookingRedirectUrl] = useState("");
  const [bookingRedirectType, setBookingRedirectType] = useState("");

  const reset = () => {
    setLeadName("");
    setLeadMobile("");
    setLeadPrefDate("");
    setLeadPrefTime("");
    setLeadNotes("");
    setLeadDisclaimerAgreed(false);
    setLeadPdpaConsent(false);
    marketing.reset();
  };

  const handleSaveBookingLead = async () => {
    if (!leadName.trim() || !leadMobile.trim()) {
      toast.error("Please fill in your name and mobile number");
      return;
    }
    if (!isValidMobileNumber(leadMobile)) {
      toast.error("Please enter a valid mobile number");
      return;
    }
    if (!leadDisclaimerAgreed) {
      toast.error("Please agree to the disclaimer to continue");
      return;
    }
    if (!leadPdpaConsent) {
      toast.error("Please provide consent to proceed");
      return;
    }
    setLeadSubmitting(true);
    try {
      const sanitizedMobile = sanitizeMobileNumber(leadMobile);

      const { data: clinicData } = await supabase
        .from("clinics")
        .select("booking_url, phone")
        .eq("id", clinicId)
        .single();

      const bookingUrl = clinicData?.booking_url || null;
      const clinicPhone = clinicData?.phone?.replace(/\D/g, "") || "";
      const useWhatsApp = preferWhatsApp && !!clinicPhone;
      const redirectType = useWhatsApp ? "whatsapp" : (bookingUrl ? "web" : clinicPhone ? "whatsapp" : "web");

      const composedNotes = [
        doctorName ? `Preferred doctor: ${doctorName}` : null,
        leadNotes.trim() || null,
      ]
        .filter(Boolean)
        .join("\n");

      const { data: response } = await supabase.functions.invoke("queue-lookup", {
        body: {
          action: "save_booking_lead",
          clinic_id: clinicId,
          mobile_number: sanitizedMobile,
          patient_name: leadName.trim(),
          clinic_name: clinicName,
          booking_type: "external",
          redirect_type: redirectType,
          redirect_url: useWhatsApp ? null : (bookingUrl || null),
          preferred_date: leadPrefDate || null,
          preferred_time: leadPrefTime || null,
          notes: composedNotes || null,
        },
      });

      const marketingText = response?.success ? await marketing.save(leadMobile) : "";
      const caseId = response?.case_id || "";
      setBookingCaseId(caseId);

      let redirectUrl = "";
      if (useWhatsApp || (!bookingUrl && clinicPhone)) {
        const message = encodeURIComponent(
          `Hi, I'd like to book an appointment.\nName: ${leadName.trim()}\nCase ID: ${caseId}`,
        );
        redirectUrl = `https://wa.me/${clinicPhone}?text=${message}`;
      } else if (bookingUrl) {
        const separator = bookingUrl.includes("?") ? "&" : "?";
        redirectUrl = `${bookingUrl}${separator}case_id=${encodeURIComponent(caseId)}`;
      }

      onOpenChange(false);
      if (redirectUrl) window.open(appendMarketingToWhatsApp(redirectUrl, marketingText), "_blank");
    } catch (err) {
      console.error("Lead save error:", err);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLeadSubmitting(false);
    }
  };

  return (
    <>
      <Dialog
        open={open}
        onOpenChange={(o) => {
          onOpenChange(o);
          if (!o) reset();
        }}
      >
        <DialogContent className="max-w-sm max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-base">{preferWhatsApp ? "Continue to Clinic WhatsApp" : "Continue to Clinic Booking"} — {clinicName}</DialogTitle>
            <DialogDescription className="text-xs">Enter your details to proceed</DialogDescription>
          </DialogHeader>
          <div className="space-y-3">
            <div>
              <Label htmlFor="lead-name" className="text-xs font-medium">
                Patient Name <span className="text-muted-foreground font-normal">(as per NRIC)</span> *
              </Label>
              <Input
                id="lead-name"
                type="text"
                value={leadName}
                onChange={(e) => setLeadName(e.target.value)}
                placeholder="Enter Patient Full Name"
                className="mt-1 h-9 text-sm"
              />
            </div>
            <div>
              <Label htmlFor="lead-mobile" className="text-xs font-medium">Mobile Number *</Label>
              <Input
                id="lead-mobile"
                type="tel"
                value={leadMobile}
                onChange={(e) => setLeadMobile(e.target.value)}
                placeholder="e.g. +6591234567"
                className="mt-1 h-9 text-sm"
              />
              <p className="text-[10px] text-muted-foreground mt-0.5">8-15 digits, country code optional</p>
            </div>
            <div>
              <Label htmlFor="lead-notes" className="text-xs font-medium">Notes</Label>
              <Textarea
                id="lead-notes"
                value={leadNotes}
                onChange={(e) => setLeadNotes(e.target.value)}
                placeholder="Any additional information..."
                className="mt-1 text-sm min-h-[60px]"
              />
            </div>

            <div className="p-2.5 rounded-md bg-muted/50 border border-border/40 space-y-1.5">
              <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide">Please Note</p>
              <ul className="space-y-1 text-[11px] text-muted-foreground list-disc pl-3.5">
                <li>This submission sends your request to the clinic for booking</li>
                <li>The clinic will contact you to confirm your appointment</li>
                <li>Appointment timing and availability are managed by the clinic</li>
                <li>Please ensure your contact details are accurate and reachable</li>
              </ul>
            </div>

            <div className="flex items-start gap-2">
              <Checkbox
                id="lead-disclaimer-agree"
                checked={leadDisclaimerAgreed}
                onCheckedChange={(checked) => setLeadDisclaimerAgreed(checked === true)}
                className="mt-0.5"
              />
              <Label htmlFor="lead-disclaimer-agree" className="text-[11px] text-foreground font-medium cursor-pointer leading-tight">
                I understand and agree
              </Label>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-start gap-2">
                <Checkbox
                  id="lead-pdpa-consent"
                  checked={leadPdpaConsent}
                  onCheckedChange={(checked) => setLeadPdpaConsent(checked === true)}
                  className="mt-0.5"
                />
                <Label htmlFor="lead-pdpa-consent" className="text-[11px] text-foreground font-medium cursor-pointer leading-tight">
                  I consent to ClynicQ collecting, using and disclosing my personal data, including my NRIC/FIN only where required by my selected clinic for patient registration or identity verification, for the purposes of facilitating my registration, queue management, appointment coordination and visit. I understand that my information may be shared with my selected clinic and authorised service providers where necessary, and will be handled in accordance with the{" "}
                  <a
                    href="/privacy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline text-primary"
                    onClick={(e) => e.stopPropagation()}
                  >
                    Privacy Policy
                  </a>
                  .
                </Label>
              </div>
              <p className="text-[10px] text-muted-foreground leading-tight">
                This is not for medical emergencies. Please visit A&amp;E or call emergency services if urgent.
              </p>
            </div>
          </div>
          {marketing.field}
          <DialogFooter className="gap-2 pt-1">
            <Button variant="outline" size="sm" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button
              size="sm"
              onClick={handleSaveBookingLead}
              disabled={leadSubmitting || !leadDisclaimerAgreed || !leadPdpaConsent}
              className="bg-gradient-to-r from-primary to-accent text-primary-foreground font-bold"
            >
              {leadSubmitting ? "Processing..." : "Proceed to Booking"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

    </>
  );
};
