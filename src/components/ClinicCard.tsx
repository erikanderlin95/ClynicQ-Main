import { useMarketingConsent } from "@/components/MarketingConsent";
import { appendMarketingToWhatsApp } from "@/lib/marketingConsent";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { MapPin, Clock, Users, Star, CheckCircle, Phone, AlertTriangle, Copy, Calendar, Shield, ExternalLink } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useState, useEffect } from "react";
import { clinicClosingStatus } from "@/lib/clinicStatus";
import { useLanguage } from "@/contexts/LanguageContext";
import { getBookingRoute, isManagedCareType, NMG_ATTRIBUTION_TAG } from "@/lib/pathwayUtils";
import { LeaveQueueDialog } from "@/components/LeaveQueueDialog";

const sanitizeMobileNumber = (mobile: string): string => {
  const hasPlus = mobile.trim().startsWith('+');
  const digitsOnly = mobile.replace(/\D/g, '');
  return hasPlus ? `+${digitsOnly}` : digitsOnly;
};

const isValidMobileNumber = (mobile: string): boolean => {
  const sanitized = sanitizeMobileNumber(mobile);
  return /^\+?[0-9]{8,15}$/.test(sanitized);
};

interface ClinicCardProps {
  id?: string;
  name: string;
  type: "GP" | "TCM" | "Wellness" | "Specialist";
  address: string;
  queueCount: number;
  waitTime: string;
  rating: number;
  isOpen: boolean;
  operatingHours?: unknown;
  hasDigitalQueue?: boolean;
  isNmgAffiliated?: boolean;
  bookingUrl?: string | null;
  phone?: string | null;
}

export const ClinicCard = ({
  id,
  name,
  type,
  address,
  queueCount,
  waitTime,
  rating,
  isOpen,
  operatingHours,
  hasDigitalQueue = true,
  isNmgAffiliated = false,
  bookingUrl: suppliedBookingUrl,
  phone: suppliedPhone,
}: ClinicCardProps) => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [isJoining, setIsJoining] = useState(false);
  // Recompute the closing window once a minute while the card is on screen.
  const [, setClosingClock] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setClosingClock((n) => n + 1), 60000);
    return () => window.clearInterval(id);
  }, []);
  const closingSoon = clinicClosingStatus(operatingHours) === "closingSoon";
  const [myQueueEntry, setMyQueueEntry] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [visitReason, setVisitReason] = useState("");
  const [showDisclaimer, setShowDisclaimer] = useState(false);
  const [showQueueCard, setShowQueueCard] = useState(false);
  const [patientName, setPatientName] = useState("");
  const [patientNric, setPatientNric] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [disclaimerAgreed, setDisclaimerAgreed] = useState(false);
  const [pdpaConsent, setPdpaConsent] = useState(false);
  const queueMarketing = useMarketingConsent("live_queue_card");
  const [showManagedCareModal, setShowManagedCareModal] = useState(false);
  const [mcName, setMcName] = useState("");
  const [mcPhone, setMcPhone] = useState("");
  const [mcTiming, setMcTiming] = useState("");
  const [mcConcern, setMcConcern] = useState("");
  const [mcLocation, setMcLocation] = useState("");
  const [mcUrgency, setMcUrgency] = useState("flexible");
  const [mcSubmitted, setMcSubmitted] = useState(false);
  const [mcSubmitting, setMcSubmitting] = useState(false);
  const [mcCaseId, setMcCaseId] = useState("");
  const [mcPdpaConsent, setMcPdpaConsent] = useState(false);
  const mcMarketing = useMarketingConsent("managed_care_card");
  const [joinLoading, setJoinLoading] = useState(false);
  const [joinError, setJoinError] = useState("");
  const [showLeaveDialog, setShowLeaveDialog] = useState(false);
  const isHarmony = name === "Harmony TCM Centre";
  // Standardized post-join experience across all queue clinics (Harmony TCM format)
  const isNotificationMode = true;
  // Booking lead capture state
  const [showBookingLead, setShowBookingLead] = useState(false);
  const [showBookingConfirm, setShowBookingConfirm] = useState(false);
  const [leadName, setLeadName] = useState("");
  const [leadMobile, setLeadMobile] = useState("");
  const [leadPrefDate, setLeadPrefDate] = useState("");
  const [leadPrefTime, setLeadPrefTime] = useState("");
  const [leadNotes, setLeadNotes] = useState("");
  const [leadDisclaimerAgreed, setLeadDisclaimerAgreed] = useState(false);
  const [leadPdpaConsent, setLeadPdpaConsent] = useState(false);
  const [leadSubmitting, setLeadSubmitting] = useState(false);
  const bookingMarketing = useMarketingConsent("booking_card");
  const [bookingCaseId, setBookingCaseId] = useState("");
  const [bookingRedirectUrl, setBookingRedirectUrl] = useState("");
  const [bookingRedirectType, setBookingRedirectType] = useState("");
  const [bookingPreferWhatsApp, setBookingPreferWhatsApp] = useState(false);
  const [bookingUrl, setBookingUrl] = useState<string | null>(suppliedBookingUrl ?? null);
  const [clinicPhone, setClinicPhone] = useState<string>(suppliedPhone?.replace(/\D/g, '') ?? "");

  const generateCaseId = () => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let result = "MC-";
    for (let i = 0; i < 8; i++) result += chars.charAt(Math.floor(Math.random() * chars.length));
    return result;
  };

  const handleManagedCareSubmit = async () => {
    if (!mcName.trim() || !mcPhone.trim()) {
      toast.error("Please fill in Name and Contact Number");
      return;
    }
    if (!isValidMobileNumber(mcPhone)) {
      toast.error("Please enter a valid contact number");
      return;
    }
    if (!mcPdpaConsent) {
      toast.error("Please provide consent to proceed");
      return;
    }
    setMcSubmitting(true);
    const caseId = generateCaseId();
    try {
      const { error } = await supabase.from("managed_care_cases" as any).insert({
        case_id: caseId,
        clinic_id: id || null,
        clinic_name: name,
        patient_name: mcName.trim(),
        contact_number: sanitizeMobileNumber(mcPhone),
        urgency: mcUrgency,
        source: "marketplace",
        case_type: "managed_care",
        status: "pending_coordinator_review",
      } as any);
      if (error) throw error;
      await mcMarketing.save(mcPhone);
      setMcCaseId(caseId);
      setMcSubmitted(true);
    } catch (err: any) {
      console.error("[MANAGED CARE] Error:", err);
      toast.error("Failed to submit request. Please try again.");
    } finally {
      setMcSubmitting(false);
    }
  };

  const resetManagedCareModal = () => {
    setMcName("");
    setMcPhone("");
    setMcTiming("");
    setMcConcern("");
    setMcLocation("");
    setMcUrgency("flexible");
    setMcSubmitted(false);
    setMcSubmitting(false);
    setMcCaseId("");
    setMcPdpaConsent(false);
    mcMarketing.reset();
  };

  useEffect(() => {
    if (id) {
      // On a fresh page load, cards always start in their default (not-joined) state.
      localStorage.removeItem(`queue_mobile_${id}`);
      localStorage.removeItem(`queue_nric_${id}`);
      setMyQueueEntry(null);
      const channel = supabase
        .channel(`queue-${id}`)
        .on(
          'postgres_changes',
          { event: '*', schema: 'public', table: 'queue_entries', filter: `clinic_id=eq.${id}` },
          () => { checkQueueStatus(); }
        )
        .subscribe();
      return () => { supabase.removeChannel(channel); };
    }
  }, [id]);

  useEffect(() => {
    if (suppliedBookingUrl !== undefined && suppliedPhone !== undefined) {
      setBookingUrl(suppliedBookingUrl);
      setClinicPhone(suppliedPhone?.replace(/\D/g, '') ?? "");
      return;
    }
    if (id) {
      supabase.from("clinics").select("booking_url, phone").eq("id", id).single().then(({ data }) => {
        setBookingUrl(data?.booking_url || null);
        setClinicPhone(data?.phone?.replace(/\D/g, '') || "");
      });
    }
  }, [id, suppliedBookingUrl, suppliedPhone]);

  const checkQueueStatus = async () => {
    if (!id) return;
    const storedMobile = localStorage.getItem(`queue_mobile_${id}`);
    const storedNric = localStorage.getItem(`queue_nric_${id}`);
    if (!storedMobile && !storedNric) { setMyQueueEntry(null); return; }
    try {
      const { data: response, error } = await supabase.functions.invoke("queue-lookup", {
        body: {
          action: "check_active_entry",
          clinic_id: id,
          mobile_number: storedMobile || undefined,
          patient_nric: storedNric || undefined,
        },
      });
      if (error) { console.warn("checkQueueStatus error", error); return; }
      const entry = response?.entry || null;
      setMyQueueEntry(entry);
      if (entry) {
        const mob = storedMobile || entry.mobile_number || "";
        if (mob) { localStorage.setItem(`queue_mobile_${id}`, mob); setMobileNumber(mob); }
      } else {
        localStorage.removeItem(`queue_mobile_${id}`);
        localStorage.removeItem(`queue_nric_${id}`);
      }
    } catch (err) { console.warn("checkQueueStatus exception", err); }
  };

  const handleCancelQueue = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!myQueueEntry) return;
    setShowLeaveDialog(true);
  };

  const performCancelQueue = async () => {
    if (!myQueueEntry) return;
    setIsLoading(true);
    try {
      const storedMobile = id ? localStorage.getItem(`queue_mobile_${id}`) : null;
      if (storedMobile) {
        const { data, error } = await supabase.functions.invoke("queue-lookup", {
          body: { action: "cancel_queue", clinic_id: id, mobile_number: storedMobile },
        });
        if (error) throw error;
        if (data?.error) throw new Error(data.error);
      } else {
        const { error } = await supabase.from("queue_entries").delete().eq("id", myQueueEntry.id);
        if (error) throw error;
      }
      if (id) { localStorage.removeItem(`queue_mobile_${id}`); localStorage.removeItem(`queue_nric_${id}`); }
      setMyQueueEntry(null);
    } catch (error: any) {
      toast.error(error.message || t("clinicCard.failedToLeave"));
      throw error;
    } finally { setIsLoading(false); }
  };

  const handleJoinQueue = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!id) return;
    setShowDisclaimer(true);
    setPatientNric("");
    setDisclaimerAgreed(false);
    setPdpaConsent(false);
    queueMarketing.reset();
    setJoinError("");
  };

  const getDeviceFingerprint = () => {
    const nav = navigator;
    return btoa(`${nav.userAgent}|${nav.language}|${screen.width}x${screen.height}|${new Date().getTimezoneOffset()}`).slice(0, 64);
  };

  const handleSecureSpot = async () => {
    if (!patientName.trim() || !mobileNumber.trim()) {
      setJoinError("Please fill in all fields");
      return;
    }
    if (!isValidMobileNumber(mobileNumber)) {
      setJoinError("Please enter a valid mobile number (8-15 digits)");
      return;
    }
    if (!disclaimerAgreed) {
      setJoinError("Please agree to the disclaimer to continue");
      return;
    }
    if (!pdpaConsent) {
      setJoinError("Please provide consent to proceed");
      return;
    }

    setJoinLoading(true);
    setJoinError("");
    try {
      const sanitizedMobile = sanitizeMobileNumber(mobileNumber);
      const { callQueueLookup } = await import("@/lib/queueLookup");
      const { data: response, error, status } = await callQueueLookup({
        action: "join_queue",
        clinic_id: id,
        mobile_number: sanitizedMobile,
        patient_name: patientName.trim(),
        patient_nric: patientNric.trim() || null,
        estimated_wait_time: parseInt(waitTime) || 15,
        device_fingerprint: getDeviceFingerprint(),
      });

      const payload = response ?? error;
      if (status !== 200 || payload?.error) {
        if (payload?.code === "ALREADY_IN_QUEUE") {
          await queueMarketing.save(mobileNumber);
          // Restore the existing active queue state instead of just erroring
          localStorage.setItem(`queue_mobile_${id}`, sanitizedMobile);
          if (patientNric.trim()) localStorage.setItem(`queue_nric_${id}`, patientNric.trim().toUpperCase());
          setMobileNumber(sanitizedMobile);
          if (payload.entry) {
            setMyQueueEntry(payload.entry);
            setShowDisclaimer(false);
            toast.info("You are already in the queue at this clinic");
            navigate(`/queue?clinic=${id}&mobile=${encodeURIComponent(sanitizedMobile)}`);
          } else {
            setJoinError("You already have an active queue entry at this clinic");
          }
          checkQueueStatus();
        } else if (payload?.code === "COOLDOWN") {
          setJoinError(payload.error);
        } else if (payload?.code === "RATE_LIMITED") {
          setJoinError("Too many attempts. Please try again shortly.");
        } else {
          setJoinError(payload?.error || "Failed to join queue");
        }
        return;
      }

      await queueMarketing.save(mobileNumber);
      const createdEntry = response.entry;
      localStorage.setItem(`queue_mobile_${id}`, sanitizedMobile);
      if (patientNric.trim()) localStorage.setItem(`queue_nric_${id}`, patientNric.trim().toUpperCase());
      setMobileNumber(sanitizedMobile);
      setMyQueueEntry(createdEntry);
      toast.success(t("clinicCard.joinedQueue"));
      setShowDisclaimer(false);
      setTimeout(() => checkQueueStatus(), 500);
      navigate(`/queue?clinic=${id}&mobile=${encodeURIComponent(sanitizedMobile)}`);
    } catch (err: any) {
      setJoinError(err.message || "Failed to join queue");
    } finally {
      setJoinLoading(false);
    }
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
      
      const { data: clinicData } = await supabase.from("clinics").select("booking_url, phone").eq("id", id).single();
      
      const bookingUrl = clinicData?.booking_url || null;
      const clinicPhone = clinicData?.phone?.replace(/\D/g, '') || "";
      const useWhatsApp = bookingPreferWhatsApp && !!clinicPhone;
      const redirectType = useWhatsApp ? "whatsapp" : (bookingUrl ? "web" : (clinicPhone ? "whatsapp" : "web"));

      const { data: response } = await supabase.functions.invoke("queue-lookup", {
        body: { 
          action: "save_booking_lead", 
          clinic_id: id, 
          mobile_number: sanitizedMobile, 
          patient_name: leadName.trim(), 
          clinic_name: name, 
          booking_type: "external",
          redirect_type: redirectType,
          redirect_url: useWhatsApp ? null : (bookingUrl || null),
          preferred_date: leadPrefDate || null,
          preferred_time: leadPrefTime || null,
          notes: leadNotes.trim() || null,
        },
      });

      const marketingText = response?.success ? await bookingMarketing.save(leadMobile) : "";
      const caseId = response?.case_id || "";
      setBookingCaseId(caseId);

      let redirectUrl = "";
      if (useWhatsApp) {
        const message = encodeURIComponent(`Hi, I'd like to book an appointment.\nName: ${leadName.trim()}\nCase ID: ${caseId}`);
        redirectUrl = `https://wa.me/${clinicPhone}?text=${message}`;
      } else if (bookingUrl) {
        const separator = bookingUrl.includes("?") ? "&" : "?";
        redirectUrl = `${bookingUrl}${separator}case_id=${encodeURIComponent(caseId)}`;
      } else if (clinicPhone) {
        const message = encodeURIComponent(`Hi, I'd like to book an appointment.\nName: ${leadName.trim()}\nCase ID: ${caseId}`);
        redirectUrl = `https://wa.me/${clinicPhone}?text=${message}`;
      }

      setShowBookingLead(false);
      if (redirectUrl) window.open(appendMarketingToWhatsApp(redirectUrl, marketingText), "_blank");
    } catch (err) {
      console.error("Lead save error:", err);
      toast.error("Something went wrong. Please try again.");
    } finally { setLeadSubmitting(false); }
  };

  const clinicNameSizeClass =
    name.length > 32
      ? "text-base sm:text-[17px] md:text-[15px]"
      : name.length > 24
        ? "text-[17px] sm:text-lg md:text-base"
        : "text-lg sm:text-xl md:text-[17px]";

  const resetBookingLead = () => {
    setLeadName("");
    setLeadMobile("");
    setLeadPrefDate("");
    setLeadPrefTime("");
    setLeadNotes("");
    setLeadDisclaimerAgreed(false);
    setLeadPdpaConsent(false);
    bookingMarketing.reset();
    setBookingCaseId("");
    setBookingRedirectUrl("");
    setBookingRedirectType("");
  };

  return (
    <>
      <Card className="group flex flex-col px-3 py-2.5 sm:px-3.5 sm:py-3 hover:shadow-lg transition-all duration-300 border border-emerald-300/70 hover:border-emerald-400 cursor-pointer bg-gradient-to-br from-card to-primary/5 onboarding-join-queue w-full max-w-[360px] md:max-w-[420px] mx-auto h-full" onClick={() => id && navigate(`/clinic/${id}`, { state: { clinicPreview: { id, name, type, address, rating, is_open: isOpen } } })}>
        {/* === TOP SECTION (fixed) === */}
        <div className="space-y-1">
        {/* Row 1: Name + rating */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2 flex-1 min-w-0">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary/20 to-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
              <span className="text-[15px] font-bold text-primary leading-none">{name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()}</span>
            </div>
            <h3 className={`${clinicNameSizeClass} font-bold text-foreground group-hover:text-primary transition-colors whitespace-nowrap leading-tight min-w-0`}>{name}</h3>
          </div>
        </div>

        {/* Row 1b: Type + status badges */}
        <div className="flex items-center gap-1.5 flex-wrap">
            <Badge variant="secondary" className="text-xs font-medium px-1.5 py-0 h-[20px] shrink-0">
              {type}
            </Badge>
            {closingSoon ? (
              <Badge className="text-xs font-semibold bg-orange-100 text-orange-700 border-orange-300 px-2 py-0 h-[22px] shrink-0 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
                {t("clinicCard.closingSoon")}
              </Badge>
            ) : isOpen ? (
              <Badge className="text-xs font-semibold bg-emerald-100 text-emerald-700 border-emerald-300 px-2 py-0 h-[22px] shrink-0 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                {t("clinicCard.open")}
              </Badge>
            ) : (
              <Badge variant="secondary" className="text-xs font-medium px-2 py-0 h-[22px] shrink-0 flex items-center gap-1 text-muted-foreground">
                <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/40" />
                {t("clinicCard.closed")}
              </Badge>
            )}
        </div>

        {/* Row 2: Address */}
        <div className="flex items-center gap-1 text-[15px] text-muted-foreground -mt-0.5">
          <MapPin className="h-3.5 w-3.5 flex-shrink-0" />
          <span className="line-clamp-1 font-medium">{address}</span>
        </div>
        </div>

        {/* === MIDDLE SECTION === */}
        <div className="flex-1 flex flex-col gap-1.5 mt-1.5">
        {hasDigitalQueue && (
          myQueueEntry ? (
            !isNotificationMode && (
              <div className="flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg cursor-pointer text-xs border-2"
                style={{ 
                  background: 'linear-gradient(135deg, hsl(var(--ai-cyan)/0.1), hsl(var(--ai-blue)/0.08))',
                  borderColor: 'hsl(var(--ai-cyan)/0.25)'
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  const queueUrl = `${window.location.origin}/queue/${id}`;
                  navigator.clipboard.writeText(queueUrl);
                  toast.success("Queue link copied!");
                }}
              >
                <div className="flex items-center gap-1.5 min-w-0 flex-1">
                  <Copy className="h-4 w-4 text-primary shrink-0" />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-muted-foreground leading-none mb-0.5">Save your queue link</p>
                    <p className="text-xs font-mono text-primary leading-tight truncate">{window.location.origin}/queue/{id}</p>
                  </div>
                </div>
                <Copy className="h-4 w-4 text-primary/60 shrink-0" />
              </div>
            )
          ) : (
            <div className="flex items-center gap-2 py-1 px-2 rounded border"
              style={{ 
                background: 'linear-gradient(135deg, hsl(var(--ai-cyan)/0.08), hsl(var(--ai-blue)/0.08))',
                borderColor: 'hsl(var(--ai-cyan)/0.2)'
              }}
            >
              <div className="h-6 w-6 rounded bg-primary/20 flex items-center justify-center">
                <Users className="h-3 w-3 text-primary" />
              </div>
              <div>
                <p className="text-base font-bold text-foreground leading-tight">Live Queue</p>
              </div>
            </div>
          )
        )}
        {!hasDigitalQueue && (
          <div className="flex items-center gap-2 py-1 px-2 rounded border"
            style={{
              background: 'linear-gradient(135deg, hsl(var(--ai-cyan)/0.08), hsl(var(--ai-blue)/0.08))',
              borderColor: 'hsl(var(--ai-cyan)/0.2)'
            }}
          >
            <div className="h-6 w-6 rounded bg-primary/20 flex items-center justify-center">
              <Calendar className="h-3 w-3 text-primary" />
            </div>
            <div>
              <p className="text-base font-bold text-foreground leading-tight">Appointment Only</p>
            </div>
          </div>
        )}

        {myQueueEntry ? (
          <div className="flex-1 flex flex-col justify-between gap-1.5" onClick={(e) => e.stopPropagation()}>
            <div className="flex flex-col gap-1.5">
              {/* View My Queue Status */}
              <Button
                variant="outline"
                size="sm"
                className="w-full justify-center text-sm font-semibold border-2 border-primary/40 bg-primary/5 hover:bg-primary/10 text-foreground h-10"
                onClick={(e) => {
                  e.stopPropagation();
                  const mob = myQueueEntry.mobile_number || mobileNumber || "";
                  navigate(`/queue?clinic=${id}&mobile=${encodeURIComponent(mob)}`);
                }}
              >
                <ExternalLink className="mr-1.5 h-3.5 w-3.5" />
                View My Queue Status
              </Button>

              {isNotificationMode ? (

                <div className="p-2.5 rounded-lg border-2 border-emerald-300 bg-emerald-50">
                  <div className="flex items-center gap-1.5 mb-1">
                    <CheckCircle className="h-4 w-4 text-emerald-600 shrink-0" />
                    <span className="text-sm font-bold text-foreground">You're in the queue</span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-snug">
                    {t("queue.successMessage")}
                  </p>
                </div>
              ) : (
                <div className="flex items-center justify-between px-2.5 py-2 rounded-lg border-2 border-emerald-300 bg-emerald-50"
                >
                  <div className="flex items-center gap-1.5">
                    <Users className="h-4 w-4 text-primary" />
                    <span className="text-sm font-semibold text-foreground">People Ahead</span>
                  </div>
                  <span className="text-2xl font-bold tabular-nums text-primary leading-none">{Math.max(0, myQueueEntry.queue_number - 1)}</span>
                </div>
              )}

              {myQueueEntry.check_in_code && (
                <div className="flex items-center px-2.5 py-2 bg-ai-indigo/10 rounded-lg border border-ai-indigo/30">
                  <div className="flex items-center gap-1.5">
                    <Shield className="h-3.5 w-3.5 text-ai-indigo" />
                    <span className="text-sm font-semibold text-ai-indigo">{t("clinicCard.checkInCode")}</span>
                  </div>
                </div>
              )}
            </div>
            
            {/* Action buttons — anchored bottom */}
            <div className="flex gap-1.5">
              {clinicPhone && (
                <>
                  <Button
                    asChild
                    variant="outline"
                    className="flex-1 bg-white hover:bg-emerald-50 text-emerald-700 border-2 border-emerald-600 font-bold h-10 text-xs px-1"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <a href={`https://wa.me/${clinicPhone.startsWith("65") ? clinicPhone : `65${clinicPhone}`}`} target="_blank" rel="noopener noreferrer">
                      <WhatsAppIcon className="mr-1 h-3.5 w-3.5" />
                      {t("queue.contactWhatsApp")}
                    </a>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="flex-1 bg-white hover:bg-emerald-50 text-emerald-700 border-2 border-emerald-600 font-bold h-10 text-xs px-1"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <a href={`tel:${clinicPhone}`}>
                      <Phone className="mr-1 h-3.5 w-3.5" strokeWidth={2.5} />
                      {t("queue.contactCall")}
                    </a>
                  </Button>
                </>
              )}
            </div>

          </div>
        ) : (
          <div className="flex flex-col justify-between gap-1.5 flex-1">
            <div className="flex flex-col gap-1.5 flex-1">
            {hasDigitalQueue && (
              <div className="flex flex-col gap-1.5 py-1.5 px-2 rounded border"
                style={{ 
                  background: 'linear-gradient(135deg, hsl(var(--ai-purple)/0.06), hsl(var(--ai-cyan)/0.06))',
                  borderColor: 'hsl(var(--ai-purple)/0.2)'
                }}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center gap-2">
                  <div className="h-7 w-7 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-sm shadow-primary/20 shrink-0">
                    <Users className="h-3.5 w-3.5 text-primary-foreground" strokeWidth={3} />
                  </div>
                  <p className="text-[15px] sm:text-base font-bold text-foreground leading-tight">{isHarmony ? t("clinicCard.lowWait") : t("clinicCard.joinVirtual").replace("{count}", String(queueCount))}</p>
                </div>
                <p className="text-[12px] text-foreground/80 leading-snug line-clamp-1">
                  <Star className="inline h-3 w-3 text-foreground/70 mr-1 -mt-0.5" />
                  General Consultation • Health Screening • Vaccination <span className="text-muted-foreground">+1 more</span>
                </p>
              </div>
            )}
            {!hasDigitalQueue && (() => {
              // Deterministic earliest availability based on clinic id
              const seed = (id || name).split('').reduce((a, c) => a + c.charCodeAt(0), 0);
              const daysAhead = (seed % 3) + 1; // 1-3 days ahead
              const hourOptions = ["9:00 AM", "10:30 AM", "11:00 AM", "2:00 PM", "3:30 PM"];
              const time = hourOptions[seed % hourOptions.length];
              const next = new Date();
              next.setDate(next.getDate() + daysAhead);
              const dateLabel = next.toLocaleDateString('en-SG', { weekday: 'short', day: 'numeric', month: 'short' });
              return (
                <div className="flex flex-col gap-1.5 py-1.5 px-2 rounded border"
                  style={{ 
                    background: 'linear-gradient(135deg, hsl(var(--ai-purple)/0.06), hsl(var(--ai-cyan)/0.06))',
                    borderColor: 'hsl(var(--ai-purple)/0.2)'
                  }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="flex items-center gap-2">
                    <div className="h-7 w-7 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-sm shadow-primary/20 shrink-0">
                      <Calendar className="h-3.5 w-3.5 text-primary-foreground" strokeWidth={3} />
                    </div>
                    <p className="text-[15px] sm:text-base font-bold text-foreground leading-tight">Next Available: {dateLabel}, {time}</p>
                  </div>
                  <p className="text-[12px] text-foreground/80 leading-snug line-clamp-1">
                    <Star className="inline h-3 w-3 text-foreground/70 mr-1 -mt-0.5" />
                    Massage Therapy • Acupuncture • Aromatherapy • Reflexology <span className="text-muted-foreground">+3 more</span>
                  </p>
                </div>
              );
            })()}
            </div>
            
            {/* Buttons — anchored bottom */}
            <div className="space-y-1.5">
            {(() => {
              const isOtherTCM = type === "TCM" && name !== "Harmony TCM Centre";
              const showBookingButtons = !hasDigitalQueue || name === "Harmony TCM Centre" || isOtherTCM;
              const stackVertical = false;

              const joinQueueBtn = hasDigitalQueue && !isOtherTCM && (
                <Button
                  className="flex-1 bg-gradient-to-r from-primary via-accent to-primary hover:from-primary/90 hover:via-accent/90 hover:to-primary/90 text-primary-foreground font-black text-sm shadow-lg shadow-primary/40 border-2 border-emerald-600 h-10 hover:scale-[1.02] transition-transform"
                  disabled={!isOpen || isJoining}
                  onClick={handleJoinQueue}
                >
                  <Users className="mr-1.5 h-3.5 w-3.5" strokeWidth={3} />
                  {isJoining ? t("clinicCard.joining") : t("clinicCard.joinQueue")}
                </Button>
              );

              const bookingBtnClass = "flex-1 font-bold text-sm border-2 border-emerald-600 text-foreground hover:bg-emerald-50 h-10 hover:scale-[1.02] transition-transform";
              const bookingBtnVariant = "outline" as const;
              const openLead = (e: React.MouseEvent, preferWhatsApp = false) => { e.stopPropagation(); if (id) { resetBookingLead(); setBookingPreferWhatsApp(preferWhatsApp); setShowBookingLead(true); } };

              let bookingButtons: React.ReactNode = null;
              if (showBookingButtons) {
                bookingButtons = (
                  <>
                    {clinicPhone && name !== "Harmony TCM Centre" && (
                      <Button variant={bookingBtnVariant} className={bookingBtnClass} disabled={!isOpen} onClick={(e) => openLead(e, true)}>
                        <WhatsAppIcon className="mr-1.5 h-3.5 w-3.5" />
                        {t("clinicCard.bookWhatsApp")}
                      </Button>
                    )}
                    {(bookingUrl || clinicPhone) && (
                      <Button variant={bookingBtnVariant} className={bookingBtnClass} disabled={!isOpen} onClick={openLead}>
                        <Calendar className="mr-1.5 h-3.5 w-3.5" strokeWidth={3} />
                        {t("clinicCard.bookAppointment")}
                      </Button>
                    )}
                    {!bookingUrl && !clinicPhone && (
                      <Button variant={bookingBtnVariant} className={bookingBtnClass} disabled={!isOpen} onClick={openLead}>
                        <Calendar className="mr-1.5 h-3.5 w-3.5" strokeWidth={3} />
                        Book
                      </Button>
                    )}
                  </>
                );
              }

              if (stackVertical) {
                return (
                  <div className="flex flex-col gap-1.5">
                    {joinQueueBtn}
                    {bookingButtons && <div className="flex gap-1.5">{bookingButtons}</div>}
                  </div>
                );
              }
              return (
                <div className="flex gap-1.5">
                  {joinQueueBtn}
                  {bookingButtons}
                </div>
              );
            })()}

            {/* View Details — secondary CTA */}
            <Button 
              variant="outline"
              className="w-full text-sm font-bold h-9 bg-white text-emerald-700 border-2 border-emerald-600 hover:bg-emerald-50 hover:border-emerald-700"
              onClick={(e) => { e.stopPropagation(); id && navigate(`/clinic/${id}`, { state: { clinicPreview: { id, name, type, address, rating, is_open: isOpen } } }); }}
            >
              {t("clinicCard.viewDetails")}
            </Button>
            </div>
          </div>
        )}
        </div>
    </Card>

    {/* Queue Join with Disclaimer + Checkbox */}
    <Dialog open={showDisclaimer} onOpenChange={(open) => { setShowDisclaimer(open); if (!open) { setJoinError(""); setDisclaimerAgreed(false); setPdpaConsent(false);
    queueMarketing.reset(); } }}>
      <DialogContent className="max-w-sm max-h-[85vh] overflow-y-auto visible-scrollbar">
        <DialogHeader>
          <DialogTitle className="text-base text-foreground">Join Queue Remotely</DialogTitle>
          <DialogDescription className="text-xs text-center font-bold text-red-700">
            Please return when 3–4 patients are ahead.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3">
          <div>
            <Label htmlFor="q-name" className="text-xs font-medium">Patient Name <span className="text-muted-foreground font-normal">(as per NRIC)</span></Label>
            <Input
              id="q-name"
              type="text"
              value={patientName}
              onChange={(e) => setPatientName(e.target.value)}
              placeholder="Enter Patient Full Name"
              className="mt-1 h-9 text-sm"
            />
          </div>
          <div>
            <Label htmlFor="q-nric" className="text-xs font-medium">Patient NRIC/FIN</Label>
            <Input
              id="q-nric"
              type="text"
              value={patientNric}
              onChange={(e) => setPatientNric(e.target.value)}
              placeholder="e.g. S1234567A"
              className="mt-1 h-9 text-sm"
            />
            <p className="text-[10px] text-muted-foreground mt-0.5">Only required if requested by your selected clinic for registration or identity verification.</p>
          </div>
          <div>
            <Label htmlFor="q-mobile" className="text-xs font-medium">Mobile Number</Label>
            <Input
              id="q-mobile"
              type="tel"
              value={mobileNumber}
              onChange={(e) => setMobileNumber(e.target.value)}
              placeholder="e.g. +6591234567"
              className="mt-1 h-9 text-sm"
            />
            <p className="text-[10px] text-muted-foreground mt-0.5">8-15 digits, country code optional</p>
          </div>
          <div>
            <Label htmlFor="q-reason" className="text-xs font-medium">
              {(type === "GP" || type === "TCM") ? "Visit Reason" : "Remarks (optional)"}
            </Label>
            <Input
              id="q-reason"
              type="text"
              value={visitReason}
              onChange={(e) => setVisitReason(e.target.value)}
              placeholder={(type === "GP" || type === "TCM") ? "e.g. Cold, flu, fever" : "Any additional remarks..."}
              className="mt-1 h-9 text-sm"
            />
          </div>

          {/* Mandatory Disclaimer */}
          <div className="p-2.5 rounded-md bg-muted/50 border border-border/40 space-y-1.5">
            <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide">Please Note</p>
            <ul className="space-y-1.5 text-xs text-foreground font-medium list-disc pl-3.5">
              <li>{t("queue.notice.walkIn")}</li>
              <li>Queue order is managed by the clinic and may change.</li>
              <li>Check your queue status using the link provided.</li>
              <li>Please return when 3–4 patients are ahead.</li>
              <li>The number ahead is based on active patients who checked in before you and refreshes every minute.</li>
            </ul>
          </div>

          <div className="flex items-start gap-2" onClick={(e) => e.stopPropagation()}>
            <Checkbox
              id="disclaimer-agree"
              checked={disclaimerAgreed}
              onCheckedChange={(checked) => setDisclaimerAgreed(checked === true)}
              className="mt-0.5"
            />
            <Label htmlFor="disclaimer-agree" className="text-[11px] text-foreground font-medium cursor-pointer leading-tight">
              I understand and agree
            </Label>
          </div>

          {/* Mandatory PDPA Consent */}
          <div className="space-y-1.5">
            <div className="flex items-start gap-2" onClick={(e) => e.stopPropagation()}>
              <Checkbox
                id="pdpa-consent"
                checked={pdpaConsent}
                onCheckedChange={(checked) => setPdpaConsent(checked === true)}
                className="mt-0.5"
              />
              <Label htmlFor="pdpa-consent" className="text-[11px] text-foreground font-medium cursor-pointer leading-snug">
                I consent to ClynicQ collecting, using and disclosing my personal data, including my NRIC/FIN only where required by my selected clinic for patient registration or identity verification, for the purposes of facilitating my registration, queue management, appointment coordination and visit. I understand that my information may be shared with my selected clinic and authorised service providers where necessary, and will be handled in accordance with the{" "}
                <a href="/privacy" target="_blank" rel="noopener noreferrer" className="underline text-primary" onClick={(e) => e.stopPropagation()}>
                  Privacy Policy
                </a>.
              </Label>
            </div>
            <p className="text-[10px] text-muted-foreground leading-snug pl-6">
              This is not for medical emergencies. Please visit A&amp;E or call emergency services if urgent.
            </p>
          </div>

          {queueMarketing.field}
          {joinError && (
            <p className="text-xs text-destructive font-medium">{joinError}</p>
          )}

          <DialogFooter className="gap-2 pt-1">
            <Button variant="outline" size="sm" onClick={() => setShowDisclaimer(false)}>Cancel</Button>
            <Button 
              size="sm" 
              onClick={handleSecureSpot} 
              disabled={joinLoading || !disclaimerAgreed || !pdpaConsent}
              className="bg-gradient-to-r from-primary to-accent text-primary-foreground font-bold"
            >
              {joinLoading ? "Joining..." : "Secure My Spot"}
            </Button>
          </DialogFooter>
        </div>
      </DialogContent>
    </Dialog>

    {/* Booking Lead Capture Dialog — Full Intake */}
    <Dialog open={showBookingLead} onOpenChange={(open) => { setShowBookingLead(open); if (!open) { setLeadDisclaimerAgreed(false); setLeadPdpaConsent(false);
    bookingMarketing.reset(); } }}>
      <DialogContent className="max-w-sm max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-base">{bookingPreferWhatsApp ? "Continue to Clinic WhatsApp" : "Continue to Clinic Booking"}</DialogTitle>
          <DialogDescription className="text-xs">Enter your details to proceed</DialogDescription>
        </DialogHeader>
        <div className="space-y-3">
          <div>
            <Label htmlFor="lead-name" className="text-xs font-medium">Patient Name <span className="text-muted-foreground font-normal">(as per NRIC)</span> *</Label>
            <Input id="lead-name" type="text" value={leadName} onChange={(e) => setLeadName(e.target.value)} placeholder="Enter Patient Full Name" className="mt-1 h-9 text-sm" />
          </div>
          <div>
            <Label htmlFor="lead-mobile" className="text-xs font-medium">Mobile Number *</Label>
            <Input id="lead-mobile" type="tel" value={leadMobile} onChange={(e) => setLeadMobile(e.target.value)} placeholder="e.g. +6591234567" className="mt-1 h-9 text-sm" />
            <p className="text-[10px] text-muted-foreground mt-0.5">8-15 digits, country code optional</p>
          </div>
          <div>
            <Label htmlFor="lead-notes" className="text-xs font-medium">Notes</Label>
            <Textarea id="lead-notes" value={leadNotes} onChange={(e) => setLeadNotes(e.target.value)} placeholder="Any additional information..." className="mt-1 text-sm min-h-[60px]" />
          </div>

          {/* Mandatory Disclaimer */}
          <div className="p-2.5 rounded-md bg-muted/50 border border-border/40 space-y-1.5">
            <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide">Please Note</p>
            <ul className="space-y-1 text-[11px] text-muted-foreground list-disc pl-3.5">
              <li>This submission sends your request to the clinic for booking</li>
              <li>The clinic will contact you to confirm your appointment</li>
              <li>Appointment timing and availability are managed by the clinic</li>
              <li>Please ensure your contact details are accurate and reachable</li>
            </ul>
          </div>

          <div className="flex items-start gap-2" onClick={(e) => e.stopPropagation()}>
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

          {/* PDPA Consent */}
          <div className="space-y-1.5">
            <div className="flex items-start gap-2" onClick={(e) => e.stopPropagation()}>
              <Checkbox
                id="lead-pdpa-consent"
                checked={leadPdpaConsent}
                onCheckedChange={(checked) => setLeadPdpaConsent(checked === true)}
                className="mt-0.5"
              />
              <Label htmlFor="lead-pdpa-consent" className="text-[11px] text-foreground font-medium cursor-pointer leading-tight">
                I consent to ClynicQ collecting, using and disclosing my personal data, including my NRIC/FIN only where required by my selected clinic for patient registration or identity verification, for the purposes of facilitating my registration, queue management, appointment coordination and visit. I understand that my information may be shared with my selected clinic and authorised service providers where necessary, and will be handled in accordance with the{" "}
                <a href="/privacy" target="_blank" rel="noopener noreferrer" className="underline text-primary" onClick={(e) => e.stopPropagation()}>
                  Privacy Policy
                </a>.
              </Label>
            </div>
            <p className="text-[10px] text-muted-foreground leading-tight">
              This is not for medical emergencies. Please visit A&amp;E or call emergency services if urgent.
            </p>
          </div>
        </div>
        {bookingMarketing.field}
        <DialogFooter className="gap-2 pt-1">
          <Button variant="outline" size="sm" onClick={() => setShowBookingLead(false)}>Cancel</Button>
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

    {/* NMG Managed Care Request Modal */}
    <Dialog open={showManagedCareModal} onOpenChange={(open) => { setShowManagedCareModal(open); if (!open) resetManagedCareModal(); }}>
      <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-primary" />
            Request Managed Care Support
          </DialogTitle>
        </DialogHeader>
        {!mcSubmitted ? (
          <div className="space-y-4">
            <Badge variant="secondary" className="text-xs">Managed Care Pathway</Badge>

            <div className="space-y-2">
              <Label htmlFor="mc-name">Name *</Label>
              <Input id="mc-name" value={mcName} onChange={(e) => setMcName(e.target.value)} placeholder="Your full name" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="mc-phone">Contact Number *</Label>
              <Input id="mc-phone" type="tel" value={mcPhone} onChange={(e) => setMcPhone(e.target.value)} placeholder="e.g. +6591234567" />
            </div>

            <div className="flex items-start gap-2 pt-1">
              <Checkbox
                id="mc-card-pdpa-consent"
                checked={mcPdpaConsent}
                onCheckedChange={(checked) => setMcPdpaConsent(checked === true)}
                className="mt-0.5"
              />
              <Label htmlFor="mc-card-pdpa-consent" className="text-[11px] text-foreground font-medium cursor-pointer leading-snug">
                I consent to ClynicQ collecting, using and disclosing my personal data, including my NRIC/FIN where required by the selected clinic, for the purpose of facilitating my registration, queue management, appointment coordination and visit. I understand that my information may be shared with the selected clinic and authorised service providers where necessary, and will be handled in accordance with the{" "}
                <a href="/privacy" target="_blank" rel="noopener noreferrer" className="underline text-primary" onClick={(e) => e.stopPropagation()}>
                  Privacy Policy
                </a>.
              </Label>
            </div>

            {mcMarketing.field}
            <div className="border-t pt-4">
              <p className="text-xs text-muted-foreground mb-3">{NMG_ATTRIBUTION_TAG}</p>
              <Button className="w-full" onClick={handleManagedCareSubmit} disabled={mcSubmitting || !mcPdpaConsent}>
                <Shield className="mr-2 h-4 w-4" />
                {mcSubmitting ? "Submitting..." : "Submit Request"}
              </Button>
            </div>
          </div>
        ) : (
          <div className="text-center space-y-4 py-4">
            <CheckCircle className="h-14 w-14 text-primary mx-auto" />
            <h3 className="text-xl font-bold text-foreground">Request Received</h3>
            <p className="text-sm text-muted-foreground">
              Your request has been received. A care coordinator will review your case and contact you shortly to recommend the most suitable provider.
            </p>
            <div className="bg-muted rounded-lg p-3">
              <p className="text-xs text-muted-foreground">Case Reference</p>
              <p className="text-xl font-mono font-bold text-foreground">{mcCaseId}</p>
            </div>
            <Button
              className="w-full"
              onClick={() => {
                const message = encodeURIComponent(`Hi, I have a managed care request. My Case ID is: ${mcCaseId}. Please assist me.`);
                window.open(appendMarketingToWhatsApp(`https://wa.me/?text=${message}`, mcMarketing.handoff), "_blank");
              }}
            >
              <WhatsAppIcon className="mr-2 h-4 w-4 text-primary-foreground" />
              Chat with Care Coordinator
            </Button>
            <p className="text-xs text-muted-foreground">{NMG_ATTRIBUTION_TAG}</p>
          </div>
        )}
      </DialogContent>
    </Dialog>

    <LeaveQueueDialog
      open={showLeaveDialog}
      onOpenChange={setShowLeaveDialog}
      onConfirm={performCancelQueue}
      patientName={myQueueEntry?.patient_name}
      mobileNumber={myQueueEntry?.mobile_number || (id ? localStorage.getItem(`queue_mobile_${id}`) || undefined : undefined)}
      clinicId={id}
      clinicName={name}
      queueEntryId={myQueueEntry?.id}
      queueNumber={myQueueEntry?.queue_number}
    />
  </>);
};
