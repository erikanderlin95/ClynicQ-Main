import { useMarketingConsent } from "@/components/MarketingConsent";
import { appendMarketingToWhatsApp } from "@/lib/marketingConsent";
import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useLanguage } from "@/contexts/LanguageContext";
import { StaffNotifications } from "@/components/StaffNotifications";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { CheckCircle2, AlertTriangle, Copy, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { format } from "date-fns";
import { notifySuccessfulQueueJoin } from "@/lib/queueJoinCounter";

// Singapore WhatsApp number: digits only, defaulting to +65 for local 8-digit numbers.
const toWhatsAppNumber = (phone: string): string => {
  const digits = (phone || "").replace(/\D/g, "");
  if (!digits) return "";
  return digits.startsWith("65") ? digits : `65${digits}`;
};

export default function Queue() {
  const [searchParams] = useSearchParams();
  const clinicId = searchParams.get("clinic");
  const mobileNumberFromUrl = searchParams.get("mobile");
  const storedMobileNumber = clinicId ? localStorage.getItem(`queue_mobile_${clinicId}`) : null;
  const mobileNumber = mobileNumberFromUrl || storedMobileNumber;
  const navigate = useNavigate();
  const { user } = useAuth();
  const { t } = useLanguage();
  
  const [clinic, setClinic] = useState<any>(null);
  const [queueData, setQueueData] = useState<any[]>([]);
  const [myQueueEntry, setMyQueueEntry] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [rating, setRating] = useState(0);
  const [lastRefresh, setLastRefresh] = useState(Date.now());
  const [showDisclaimerDialog, setShowDisclaimerDialog] = useState(false);
  const [showPreConsultDialog, setShowPreConsultDialog] = useState(false);
  const [visitReason, setVisitReason] = useState("");
  const [visitType, setVisitType] = useState("General Consultation");
  const [disclaimerAgreed, setDisclaimerAgreed] = useState(false);
  const marketing = useMarketingConsent("live_queue_page");
  const [previousPosition, setPreviousPosition] = useState<number | null>(null);
  const [showQueueShiftAlert, setShowQueueShiftAlert] = useState(false);
  
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (!myQueueEntry || myQueueEntry.status !== "waiting") return;
    const interval = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(interval);
  }, [myQueueEntry?.id, myQueueEntry?.status]);


  useEffect(() => {
    if (!clinicId) {
      toast.error("No clinic selected");
      navigate("/");
      return;
    }

    loadQueueData();
    const unsubscribe = subscribeToQueue();
    
    // Auto-refresh indicator every 10 seconds
    const refreshInterval = setInterval(() => {
      setLastRefresh(Date.now());
    }, 10000);
    
    return () => {
      if (unsubscribe) unsubscribe();
      clearInterval(refreshInterval);
    };
  }, [clinicId, user, mobileNumber]);

  // Auto-open disclaimer when navigating from clinic card with join=1
  useEffect(() => {
    const wantsToJoin = searchParams.get("join") === "1";
    if (wantsToJoin && !loading) {
      if (!myQueueEntry) {
        setShowDisclaimerDialog(true);
      }
      const params = new URLSearchParams(searchParams);
      params.delete("join");
      navigate(`/queue?clinic=${clinicId}&${params.toString()}`.replace(/&$/, ""), { replace: true });
    }
  }, [searchParams, myQueueEntry, loading]);

  const loadQueueData = async () => {
    try {
      // Load clinic details
      const { data: clinicData, error: clinicError } = await supabase
        .from("clinics")
        .select("*")
        .eq("id", clinicId)
        .single();

      if (clinicError) throw clinicError;
      setClinic(clinicData);

      // Load public queue list via edge function (no personal data exposed)
      const { data: queueListResponse, error: queueListError } = await supabase.functions.invoke(
        "queue-lookup",
        {
          body: {
            action: "get_public_queue_list",
            clinic_id: clinicId,
            mobile_number: mobileNumber || "anonymous", // Required param but not used for this action
          },
        }
      );

      if (queueListError) throw queueListError;
      setQueueData(queueListResponse?.queue || []);

      // Check if user is in queue (any active status including served for feedback)
      let userQueue = null;
      let position = null;
      
      if (mobileNumber) {
        // Use edge function for mobile lookup (secure - bypasses RLS)
        const { data: lookupResponse, error: lookupError } = await supabase.functions.invoke(
          "queue-lookup",
          {
            body: {
              action: "get_queue_position",
              clinic_id: clinicId,
              mobile_number: mobileNumber,
            },
          }
        );
        
        if (lookupError) {
          console.error("Queue lookup error:", lookupError);
        } else {
          userQueue = lookupResponse?.entry || null;
          position = lookupResponse?.position || null;
        }
      } else if (user) {
        // For authenticated users, query by user_id (allowed by RLS)
        const { data } = await supabase
          .from("queue_entries")
          .select("*")
          .eq("clinic_id", clinicId)
          .eq("user_id", user.id)
          .in("status", ["waiting", "checked_in", "serving", "served"])
          .order("created_at", { ascending: false })
          .limit(1)
          .maybeSingle();

        userQueue = data;
      }

      setMyQueueEntry(userQueue);
      
      // Detect queue position shift
      if (userQueue && userQueue.queue_number) {
        const currentPosition = position || (queueListResponse?.queue?.findIndex((q: any) => q.id === userQueue.id) + 1) || 0;
        if (previousPosition !== null && currentPosition > 0 && currentPosition !== previousPosition && Math.abs(currentPosition - previousPosition) > 1) {
          setShowQueueShiftAlert(true);
          setTimeout(() => setShowQueueShiftAlert(false), 10000);
        }
        if (currentPosition > 0) {
          setPreviousPosition(currentPosition);
        }
      }
    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  const subscribeToQueue = () => {
    const channel = supabase
      .channel(`queue-${clinicId}`)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "queue_entries",
          filter: `clinic_id=eq.${clinicId}`,
        },
        (payload: any) => {
          console.log("Queue update:", payload);
          loadQueueData();
          
          // Check if this update affects current user
          if (payload.new && user && payload.new.user_id === user.id) {
            if (payload.new.status === "served") {
              toast.success(t("queue.thankYou"));
            } else if (payload.new.status === "serving") {
              toast.success(t("queue.beingServedNow"));
            }
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  };

  const joinQueue = async () => {
    if (!clinicId) return;

    // We must be able to identify you later to show your position + check-in.
    if (!user && !mobileNumber) {
      toast.error("Please sign in or provide a mobile number to join the queue.");
      return;
    }

    try {
      // Query current waiting queue entries to get accurate count
      const { data: currentQueue, error: queueError } = await supabase
        .from("queue_entries")
        .select("*")
        .eq("clinic_id", clinicId)
        .eq("status", "waiting")
        .order("queue_number", { ascending: true });

      if (queueError) throw queueError;

      // Calculate next queue number from current queue length
      const nextQueueNumber = (currentQueue?.length || 0) + 1;
      const estimatedWait = (nextQueueNumber - 1) * 15;

      const { data: createdEntry, error } = await supabase
        .from("queue_entries")
        .insert({
          clinic_id: clinicId,
          user_id: user?.id || null,
          mobile_number: mobileNumber || null,
          queue_number: nextQueueNumber,
          status: "waiting",
          estimated_wait_time: estimatedWait,
          visit_type: visitType,
        })
        .select()
        .single();

      if (error) throw error;

      await marketing.save(mobileNumber || "", user?.email);
      if (mobileNumber) {
        localStorage.setItem(`queue_mobile_${clinicId}`, mobileNumber);
      }

      // Update UI immediately (don’t rely on realtime)
      if (createdEntry) {
        notifySuccessfulQueueJoin(createdEntry.id);
        setMyQueueEntry(createdEntry);
        setQueueData([...(currentQueue || []), createdEntry].sort((a: any, b: any) => a.queue_number - b.queue_number));
      }

      toast.success(t("queue.joinQueue") + "!");
      toast.info(t("queue.smsConfirmation"));

      setShowPreConsultDialog(false);
      setShowDisclaimerDialog(false);
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  const handleJoinQueueClick = () => {
    marketing.reset();
    setShowDisclaimerDialog(true);
  };

  const handleDisclaimerAgree = () => {
    setDisclaimerAgreed(true);
    setShowDisclaimerDialog(false);
    setShowPreConsultDialog(true);
  };





  const formatCountdown = (ms: number) => {
    const totalSeconds = Math.max(0, Math.ceil(ms / 1000));
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    if (hours > 0) return `${hours}h ${minutes}m`;
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-8">
          <p>{t("queue.loading")}</p>
        </div>
        <Footer />
      </div>
    );
  }

  const myPosition = myQueueEntry ? queueData.findIndex((q) => q.id === myQueueEntry.id) + 1 : null;
  const estimatedWaitMinutes = myQueueEntry
    ? myPosition
      ? Math.max(0, (myPosition - 1) * 15)
      : myQueueEntry.estimated_wait_time ?? 0
    : 0;
  const createdAtMs = myQueueEntry?.created_at ? new Date(myQueueEntry.created_at).getTime() : Date.now();
  const waitTargetMs = createdAtMs + estimatedWaitMinutes * 60_000;
  const waitRemainingMs = myQueueEntry ? Math.max(0, waitTargetMs - now) : 0;
  const waitCountdown = formatCountdown(waitRemainingMs);


  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 py-4 max-w-4xl">
        {/* Staff Notifications */}
        <div className="mb-3">
          <StaffNotifications />
        </div>

        <Card className="mb-3 bg-gradient-to-r from-card to-primary/5">
          <CardHeader className="px-4 sm:px-6 pb-2">
            <div className="flex items-start justify-between">
              <div>
                <CardTitle className="text-lg sm:text-xl">{clinic?.name}</CardTitle>
                <CardDescription className="mt-0.5 text-sm">{clinic?.address}</CardDescription>
              </div>
            </div>
          </CardHeader>
        </Card>

        {myQueueEntry ? (
          <Card className="mb-3 border-primary bg-gradient-to-br from-primary/5 to-accent/5">
            <CardHeader className="px-4 sm:px-6 pb-2">
              <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
                <CheckCircle2 className="h-5 w-5 text-primary" />
                {t("queue.youreInQueue")}
              </CardTitle>
            </CardHeader>
            <CardContent className="px-4 sm:px-6">
              <div className="space-y-3">
                {/* People Ahead — main information */}
                <div className="text-center p-4 sm:p-5 rounded-xl border-2 border-primary/40 bg-primary/10">
                  <p className="text-sm sm:text-base font-semibold text-foreground mb-1">{t("queue.peopleAhead")}</p>
                  <p className="text-5xl sm:text-6xl font-bold text-primary leading-none">
                    {myPosition ? Math.max(0, myPosition - 1) : 0}
                  </p>
                  <p className="text-xs sm:text-sm text-muted-foreground mt-1">{t("queue.aheadSuffix")}</p>
                </div>

                {/* Dynamic instruction based on people ahead */}
                <div className="p-3 sm:p-4 bg-destructive/10 border border-destructive/30 rounded-lg">
                  <p className="text-sm sm:text-base text-destructive font-semibold leading-relaxed">
                    {(() => {
                      const ahead = myPosition ? Math.max(0, myPosition - 1) : 0;
                      if (ahead > 4) return t("queue.instruction.moreThan4");
                      if (ahead >= 3 && ahead <= 4) return t("queue.instruction.threeToFour");
                      return t("queue.instruction.zeroToTwo");
                    })()}
                  </p>
                </div>

                {/* Verify with patient NRIC upon arrival */}
                {myQueueEntry.check_in_code && myQueueEntry.status === 'waiting' && (
                  <div className="text-center p-3 sm:p-4 border-2 border-ai-indigo/40 rounded-lg bg-ai-indigo/10">
                    <p className="text-sm sm:text-base font-medium text-ai-indigo">{t("queue.checkInCode")}</p>
                  </div>
                )}

                {/* Save queue link */}
                {myQueueEntry.status === 'waiting' && (
                  <div className="p-2.5 border border-primary/30 rounded-md space-y-1.5 bg-primary/5">
                    <p className="text-xs font-medium">{t("clinicCard.saveQueueLink")}</p>
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full text-xs border-primary/40 hover:bg-primary/10"
                      onClick={() => {
                        const mob = myQueueEntry.mobile_number || mobileNumber || "";
                        const queueUrl = `${window.location.origin}/queue?clinic=${clinicId}&mobile=${encodeURIComponent(mob)}`;
                        navigator.clipboard.writeText(queueUrl);
                        toast.success("Link copied!");
                      }}
                    >
                      <Copy className="mr-1.5 h-3.5 w-3.5" />
                      Copy Link
                    </Button>
                    <p className="text-[11px] font-medium text-foreground">Use this link to return to your queue anytime.</p>
                  </div>
                )}

                {myQueueEntry.status === 'checked_in' && (
                  <Badge variant="default" className="w-full justify-center py-3 text-sm bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border-emerald-500">
                    📅 <a href="/booking" className="underline ml-1">{t("queue.rebookLink")}</a>
                  </Badge>
                )}

                {/* Patient notice */}
                <div className="p-3 sm:p-4 bg-muted rounded-lg border border-border">
                  <p className="text-sm sm:text-base font-semibold text-foreground mb-1.5">{t("queue.patientNotice")}</p>
                  <ul className="space-y-1.5 text-sm sm:text-base text-foreground leading-relaxed">
                    <li>• {t("queue.notice.walkIn")}</li>
                    <li>• {t("queue.notice.refresh")}</li>
                    <li>• {t("queue.notice.order")}</li>
                    <li>• {t("queue.notice.absent")}</li>
                    <li>• {t("queue.notice.noGuarantee")}</li>
                  </ul>
                </div>



                <div className="pt-2">
                  {myQueueEntry.status === 'waiting' && clinic?.phone && (
                    <div className="grid grid-cols-2 gap-2">
                      <a
                        href={`https://wa.me/${toWhatsAppNumber(clinic.phone)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-semibold h-11 px-2 py-2 transition-colors"
                      >
                        <WhatsAppIcon className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                        {t("queue.contactWhatsApp")}
                      </a>
                      <a
                        href={`tel:${clinic.phone}`}
                        className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-semibold h-11 px-2 py-2 transition-colors"
                      >
                        <Phone className="h-4 w-4 sm:h-5 sm:w-5" />
                        {t("queue.contactCall")}
                      </a>
                    </div>
                  )}
                  {myQueueEntry.status === 'checked_in' && (
                    <div className="w-full p-5 sm:p-6 bg-emerald-50 dark:bg-emerald-950/20 border-2 border-emerald-500 rounded-lg">
                      <div className="flex items-center justify-center gap-2 mb-2">
                        <CheckCircle2 className="h-6 w-6 text-emerald-700 dark:text-emerald-300" />
                        <p className="text-center text-emerald-700 dark:text-emerald-300 font-semibold text-lg">

                          {t("queue.checkedInLabel")}
                        </p>
                      </div>
                      <p className="text-center text-emerald-600 dark:text-emerald-400 text-sm">
                        {format(new Date(myQueueEntry.updated_at || myQueueEntry.created_at || new Date()), 'h:mm a')}
                      </p>
                    </div>
                  )}

                </div>
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card>
            <CardHeader>
              <CardTitle>{t("queue.joinQueue")}</CardTitle>
              <CardDescription>
                {t("queue.notifiedWhenTurn")}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button onClick={handleJoinQueueClick} className="w-full" size="lg">
                {t("queue.joinQueue")}
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Queue Shift Alert */}
        {showQueueShiftAlert && myQueueEntry && (
          <Alert className="mb-6 border-amber-500 bg-amber-50 dark:bg-amber-950/20">
            <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-400" />
            <AlertDescription className="text-amber-800 dark:text-amber-200">
              {t("queue.queueShiftNotice")}
            </AlertDescription>
          </Alert>
        )}


      </div>

      {/* Disclaimer Dialog */}
      <Dialog open={showDisclaimerDialog} onOpenChange={setShowDisclaimerDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-amber-500" />
              {t("queue.disclaimer.title")}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            <ul className="space-y-2.5 text-sm text-muted-foreground list-disc pl-5">
              <li>{t("queue.disclaimer.bullet1")}</li>
              <li>{t("queue.disclaimer.bullet2")}</li>
              <li>{t("queue.disclaimer.bullet3")}</li>
              <li>{t("queue.disclaimer.bullet4")}</li>
            </ul>
          </div>
          <Button onClick={handleDisclaimerAgree} className="w-full" size="lg">
            {t("queue.disclaimer.understand")}
          </Button>
        </DialogContent>
      </Dialog>

      {/* Pre-Consult Form Dialog */}
      <Dialog open={showPreConsultDialog} onOpenChange={setShowPreConsultDialog}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>{t("queue.preConsult.title")}</DialogTitle>
            <DialogDescription>
              {t("queue.preConsult.description")}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 pt-4">
            <div className="space-y-2">
              <Label htmlFor="visitType">{t("queue.preConsult.visitType")}</Label>
              <Select value={visitType} onValueChange={setVisitType}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="General Consultation">{t("queue.visitTypeGeneral")}</SelectItem>
                  <SelectItem value="Follow-up">{t("queue.visitTypeFollowUp")}</SelectItem>
                  <SelectItem value="Acute Condition">{t("queue.visitTypeAcute")}</SelectItem>
                  <SelectItem value="Chronic Condition">{t("queue.visitTypeChronic")}</SelectItem>
                  <SelectItem value="Health Screening">{t("queue.visitTypeScreening")}</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="visitReason">{t("queue.preConsult.visitReason")}</Label>
              <Textarea
                id="visitReason"
                placeholder={t("queue.preConsult.visitReasonPlaceholder")}
                value={visitReason}
                onChange={(e) => setVisitReason(e.target.value)}
                rows={4}
                className="resize-none"
              />
            </div>
            {marketing.field}
            <Button onClick={joinQueue} className="w-full" size="lg">
              {t("queue.preConsult.continue")}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
}
