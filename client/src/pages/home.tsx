import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Eye, EyeOff, ShieldCheck, ShieldAlert, Key, Lock, RefreshCw, Copy, Check } from "lucide-react";
import { StrengthMeter } from "@/components/ui/strength-meter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { toast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

export default function Home() {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [score, setScore] = useState(0);
  const [crackTime, setCrackTime] = useState("INSTANT");
  const [copied, setCopied] = useState(false);

  // Requirements
  const requirements = [
    { label: "12+ Characters", met: password.length >= 12 },
    { label: "Uppercase Letter", met: /[A-Z]/.test(password) },
    { label: "Lowercase Letter", met: /[a-z]/.test(password) },
    { label: "Number", met: /[0-9]/.test(password) },
    { label: "Special Character", met: /[^A-Za-z0-9]/.test(password) },
  ];

  // Calculate Score
  useEffect(() => {
    if (!password) {
      setScore(0);
      setCrackTime("INSTANT");
      return;
    }

    let calculatedScore = 0;
    const metCount = requirements.filter(r => r.met).length;
    
    // Basic length penalty
    if (password.length < 8) {
      calculatedScore = 1;
      setCrackTime("INSTANTLY");
    } else {
      if (metCount <= 2) {
        calculatedScore = 2;
        setCrackTime("2 MINUTES");
      } else if (metCount === 3 || metCount === 4) {
        calculatedScore = 3;
        setCrackTime("3 DAYS");
      } else if (metCount === 5) {
        calculatedScore = 4;
        setCrackTime("400 YEARS");
      }
    }
    setScore(calculatedScore);
  }, [password]);

  const generatePassword = () => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+";
    let newPass = "";
    for (let i = 0; i < 16; i++) {
      newPass += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setPassword(newPass);
  };

  const copyToClipboard = () => {
    if (!password) return;
    navigator.clipboard.writeText(password);
    setCopied(true);
    toast({
      title: "Password Copied",
      description: "Stored safely in your clipboard.",
    });
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-background text-foreground relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 via-background to-background pointer-events-none" />
      <div className="scanline" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md relative z-10"
      >
        <div className="text-center mb-8 space-y-2">
          <div className="inline-flex items-center justify-center p-3 rounded-full bg-primary/10 mb-4 ring-1 ring-primary/20 glow-box">
            <Lock className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-3xl font-bold tracking-tighter glow-text">PASSWORD<span className="text-primary">FORTRESS</span></h1>
          <p className="text-muted-foreground font-mono text-sm">SECURE_ACCESS_TERMINAL // V.1.0.4</p>
        </div>

        <Card className="border-border/50 bg-card/50 backdrop-blur-xl shadow-2xl">
          <CardHeader>
            <CardTitle className="sr-only">Password Checker</CardTitle>
            <CardDescription className="sr-only">Enter password to check strength</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            
            {/* Input Section */}
            <div className="space-y-2">
              <div className="relative group">
                <Input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="ENTER_PASSWORD..."
                  className="pr-24 h-14 bg-background/50 border-input/50 focus-visible:ring-primary font-mono text-lg tracking-wider"
                  data-testid="input-password"
                />
                <div className="absolute right-2 top-1/2 -translate-y-1/2 flex gap-1">
                   {password && (
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={copyToClipboard}
                      className="h-8 w-8 hover:text-primary transition-colors"
                      data-testid="button-copy"
                    >
                      {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    </Button>
                  )}
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setShowPassword(!showPassword)}
                    className="h-8 w-8 hover:text-primary transition-colors"
                    data-testid="button-toggle-visibility"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </Button>
                </div>
              </div>
               <div className="flex justify-between">
                <Button 
                  variant="link" 
                  className="text-xs text-muted-foreground h-auto p-0 hover:text-primary"
                  onClick={generatePassword}
                  data-testid="button-generate"
                >
                  <RefreshCw className="w-3 h-3 mr-1" /> GENERATE_RANDOM
                </Button>
                 <span className="text-xs font-mono text-muted-foreground">
                  LENGTH: <span className="text-foreground">{password.length}</span>
                </span>
              </div>
            </div>

            {/* Strength Meter */}
            <StrengthMeter score={score} />

            {/* Crack Time Estimate */}
            <div className="bg-secondary/30 p-4 rounded-lg border border-white/5 flex items-center justify-between">
              <span className="text-xs font-mono text-muted-foreground">EST. CRACK TIME</span>
              <span className={cn(
                "font-mono font-bold tracking-wider",
                score === 4 ? "text-primary glow-text" : "text-foreground"
              )}>
                {crackTime}
              </span>
            </div>

            {/* Requirements Grid */}
            <div className="grid grid-cols-1 gap-2">
              {requirements.map((req, i) => (
                <div 
                  key={i} 
                  className={cn(
                    "flex items-center gap-3 text-sm p-2 rounded transition-colors duration-300",
                    req.met ? "text-primary bg-primary/5" : "text-muted-foreground"
                  )}
                >
                  <div className={cn(
                    "w-4 h-4 rounded-full flex items-center justify-center border",
                    req.met ? "border-primary bg-primary text-black" : "border-muted-foreground/30 bg-transparent"
                  )}>
                    {req.met && <Check className="w-3 h-3" strokeWidth={3} />}
                  </div>
                  <span className="font-mono text-xs">{req.label}</span>
                </div>
              ))}
            </div>

          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
