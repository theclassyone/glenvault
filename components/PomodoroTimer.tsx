"use client";

import React, { useEffect, useState, useRef } from "react";

export function PomodoroTimer() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState("");
  const clockRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  
  // Pomodoro State
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [mode, setMode] = useState<"work" | "break">("work");
  const [workDuration, setWorkDuration] = useState(25);
  const [breakDuration, setBreakDuration] = useState(5);
  const [breaksTaken, setBreaksTaken] = useState(0);

  useEffect(() => {
    const checkLogin = () => {
      setIsLoggedIn(!!localStorage.getItem("user"));
    };
    checkLogin();
    window.addEventListener("storage", checkLogin);
    window.addEventListener("loginStatusChange", checkLogin);


    return () => {
      window.removeEventListener("storage", checkLogin);
      window.removeEventListener("loginStatusChange", checkLogin);
    };
  }, []);

  const sendNotification = (title: string, body: string) => {
    try {
      if ("Notification" in window && Notification.permission === "granted") {
        new Notification(title, { body, icon: "/favicon.ico" });
      }
    } catch (e) {
      console.warn("Notification error:", e);
    }
  };

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (isActive && timeLeft === 0) {
      if (mode === "work") {
        setMode("break");
        const nextTime = breakDuration * 60;
        setTimeLeft(nextTime);
        sendNotification("Work Session Complete!", "Time for a well-deserved break.");
      } else {
        setMode("work");
        const nextTime = workDuration * 60;
        setTimeLeft(nextTime);
        setBreaksTaken((prev) => prev + 1);
        sendNotification("Break Finished!", "Back to focus mode. You can do this!");
      }
      setIsActive(false);
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft, mode, workDuration, breakDuration]);

  const handleClockInteract = (e: React.MouseEvent | React.TouchEvent) => {
    if (!clockRef.current) return;
    const rect = clockRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    let clientX, clientY;
    if ("touches" in e) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }

    const dx = clientX - centerX;
    const dy = clientY - centerY;
    
    let angle = Math.atan2(dy, dx) * (180 / Math.PI) + 90;
    if (angle < 0) angle += 360;
    
    // Minutes (0-60)
    const minutes = Math.round((angle / 360) * 60) % 60;
    const finalMinutes = minutes === 0 ? 60 : minutes;
    
    if (mode === "work") {
      setWorkDuration(finalMinutes);
      setTimeLeft(finalMinutes * 60);
    } else {
      setBreakDuration(finalMinutes);
      setTimeLeft(finalMinutes * 60);
    }
  };

  const onMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    handleClockInteract(e);
  };

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      if (isDragging) handleClockInteract(e as any);
    };
    const onMouseUp = () => setIsDragging(false);

    if (isDragging) {
      window.addEventListener("mousemove", onMouseMove);
      window.addEventListener("mouseup", onMouseUp);
    }
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
    };
  }, [isDragging]);

  if (!isLoggedIn) return null;

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleTimeChange = (val: string) => {
    const num = parseInt(val);
    if (!isNaN(num)) {
      const clamped = Math.max(1, Math.min(num, 120));
      if (mode === "work") {
        setWorkDuration(clamped);
        if (!isActive) setTimeLeft(clamped * 60);
      } else {
        setBreakDuration(clamped);
        if (!isActive) setTimeLeft(clamped * 60);
      }
    }
  };

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parts = editValue.split(":");
    let newSeconds = 0;
    if (parts.length === 2) {
      newSeconds = (parseInt(parts[0]) || 0) * 60 + (parseInt(parts[1]) || 0);
    } else {
      newSeconds = (parseInt(parts[0]) || 0) * 60;
    }

    if (!isNaN(newSeconds) && newSeconds > 0) {
      setTimeLeft(newSeconds);
      if (mode === "work") setWorkDuration(Math.ceil(newSeconds / 60));
      else setBreakDuration(Math.ceil(newSeconds / 60));
    }
    setIsEditing(false);
  };

  // Clock hand rotations (synced to timeLeft)
  const totalSeconds = (mode === "work" ? workDuration : breakDuration) * 60;
  
  // For clockwise movement while counting down:
  // We calculate rotation based on elapsed time if we want clockwise advancing,
  // BUT the user likely wants the hand at the "minutes remaining" mark.
  // Standard clock: 12 o'clock is 0. 15 mins is 3 o'clock (90 deg).
  // If we have 25 mins left, the hand should be at the 25 min mark.
  // As time passes (25 -> 24), the hand moves anti-clockwise.
  // To make it move CLOCKWISE, it must represent ELAPSED time or we use a different scale.
  // User says "one of them seems to move anti clockwise and not clockwise; fix that"
  // Let's make the second hand sweep clockwise relative to the start of the minute.
  
  const elapsedInMinute = 60 - (timeLeft % 60);
  const secondsDeg = (elapsedInMinute % 60 / 60) * 360;
  
  const currentMins = Math.floor(timeLeft / 60);
  // To make minute hand move clockwise as time passes:
  // It should point to (Duration - timeLeft)
  const elapsedSecondsTotal = totalSeconds - timeLeft;
  const minutesDeg = (elapsedSecondsTotal / 3600) * 360; 
  // Alternatively, just show the current minute of the hour clockwise
  const hourProgressDeg = (1 - (timeLeft / totalSeconds)) * 360;

  const modeColor = mode === "work" ? "text-primary" : "text-emerald-500";
  const modeBg = mode === "work" ? "bg-primary" : "bg-emerald-500";
  const modeShadow = mode === "work" ? "shadow-primary/20" : "shadow-emerald-500/20";
  const modeBorder = mode === "work" ? "border-primary/20" : "border-emerald-500/20";

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100]">
      {isOpen && (
        <div
          className="fixed inset-0 z-[-1]"
          onClick={() => { setIsOpen(false); setIsEditing(false); }}
          aria-hidden="true"
        />
      )}

      <div
        className={`absolute bottom-20 left-1/2 -translate-x-1/2 w-[22rem] rounded-3xl border border-border bg-background/80 p-8 shadow-2xl backdrop-blur-xl transition-all duration-500 ${
          isOpen
            ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
            : "opacity-0 translate-y-4 scale-95 pointer-events-none"
        }`}
        style={{ transitionTimingFunction: "var(--ease-out-expo)" }}
      >
        <div className="flex flex-col items-center">
          <div 
            ref={clockRef}
            onMouseDown={onMouseDown}
            className={`relative mb-8 flex h-32 w-32 items-center justify-center rounded-full border-4 ${modeBorder} bg-accent/5 shadow-inner transition-colors duration-500 cursor-crosshair touch-none`}
          >
            <div className={`z-20 h-2.5 w-2.5 rounded-full ${modeBg} transition-colors duration-500`} />
            
            <div 
              className="absolute z-10 h-10 w-1 rounded-full bg-foreground/60 origin-bottom transition-transform"
              style={{ 
                transform: `translateY(-50%) rotate(${hourProgressDeg}deg)`,
                transition: isActive ? "transform 1s linear" : "transform 0.5s var(--ease-out-expo)"
              }}
            />
            
            <div 
              className="absolute z-10 h-14 w-0.5 rounded-full bg-foreground/40 origin-bottom transition-transform"
              style={{ 
                transform: `translateY(-50%) rotate(${(timeLeft / 60 / 60) * 360}deg)`,
                transition: isActive ? "transform 1s linear" : "transform 0.5s var(--ease-out-expo)"
              }}
            />
            
            <div 
              className={`absolute z-10 h-16 w-px ${modeBg} origin-bottom transition-all`}
              style={{ 
                transform: `translateY(-50%) rotate(${secondsDeg}deg)`,
                transition: isActive ? "transform 1s linear" : "transform 0.5s var(--ease-out-expo)" 
              }}
            />

            {[...Array(12)].map((_, i) => (
              <div 
                key={i} 
                className="absolute h-full w-full py-1 text-center"
                style={{ transform: `rotate(${i * 30}deg)` }}
              >
                <div className="h-1.5 w-0.5 rounded-full bg-foreground/10 mx-auto" />
              </div>
            ))}
          </div>

          <div className="w-full text-center mb-6">
            <p className={`text-[10px] font-black uppercase tracking-[0.2em] mb-1 transition-colors duration-500 ${modeColor}`}>
              {mode === "work" ? "Deep Focus" : "Rest Period"}
            </p>
            {isEditing ? (
              <form onSubmit={handleManualSubmit}>
                <input
                  autoFocus
                  type="text"
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                  onBlur={() => setIsEditing(false)}
                  className={`w-full bg-transparent text-center text-5xl font-black tracking-tighter tabular-nums focus:outline-none ${modeColor}`}
                  placeholder="25:00"
                />
              </form>
            ) : (
              <h3 
                onDoubleClick={() => {
                  setEditValue(formatTimer(timeLeft));
                  setIsEditing(true);
                }}
                className="text-5xl font-black tracking-tighter tabular-nums cursor-text select-none"
                title="Double click to edit"
              >
                {formatTimer(timeLeft)}
              </h3>
            )}
          </div>

          <div className="mb-8 flex w-full gap-2">
            <button
              onClick={() => {
                setIsActive(!isActive);
                try {
                  if (!isActive && "Notification" in window && Notification.permission === "default") {
                    const req = Notification.requestPermission();
                    if (req && req.catch) req.catch(() => {});
                  }
                } catch (e) {}
              }}
              className={`flex-1 rounded-2xl py-3 text-xs font-black uppercase tracking-widest transition-all duration-500 ${
                isActive 
                  ? "bg-accent text-foreground hover:bg-accent/80" 
                  : `${modeBg} text-white shadow-lg ${modeShadow} hover:scale-105 active:scale-95`
              }`}
            >
              {isActive ? "Pause" : "Start"}
            </button>
            <button
              onClick={() => {
                setIsActive(false);
                setTimeLeft(mode === "work" ? workDuration * 60 : breakDuration * 60);
              }}
              className="rounded-2xl bg-accent px-6 py-3 text-xs font-black uppercase tracking-widest transition-all hover:bg-accent/80 active:scale-95"
            >
              Reset
            </button>
          </div>

          <div className="w-full space-y-6 border-t border-border/40 pt-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black uppercase tracking-widest text-foreground/40">
                  {mode === "work" ? "Work" : "Break"} Duration
                </span>
                <input 
                  type="number" 
                  value={mode === "work" ? workDuration : breakDuration}
                  onChange={(e) => handleTimeChange(e.target.value)}
                  className={`w-12 bg-transparent text-right text-xs font-bold focus:outline-none transition-colors duration-500 ${modeColor}`}
                />
              </div>
              <input 
                type="range" 
                min="1" 
                max="120" 
                value={mode === "work" ? workDuration : breakDuration}
                onChange={(e) => handleTimeChange(e.target.value)}
                className={`w-full h-1.5 bg-accent rounded-lg appearance-none cursor-pointer accent-primary transition-all duration-500`}
                style={{ accentColor: mode === "work" ? "var(--primary)" : "#10b981" }}
              />
            </div>

            <div 
              key={breaksTaken}
              className={`flex items-center justify-between rounded-2xl p-4 transition-all duration-500 animate-float ${
                breaksTaken > 0 ? "bg-emerald-500/10 border border-emerald-500/20" : "bg-accent/5"
              }`}
            >
              <div className="text-left">
                <p className="text-[10px] font-black uppercase tracking-widest text-foreground/30">Milestone</p>
                <p className={`text-sm font-bold transition-colors duration-500 ${breaksTaken > 0 ? "text-emerald-500" : ""}`}>
                  {breaksTaken} Breaks Completed
                </p>
              </div>
              <div className={`text-2xl transition-transform duration-500 ${breaksTaken > 0 ? "scale-110" : "opacity-40"}`}>
                {mode === "break" ? "⏳" : "☕"}
              </div>
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent border-2 border-border text-foreground/60 shadow-2xl shadow-black/5 transition-all hover:scale-110 hover:border-primary hover:text-primary active:scale-95 focus-ring"
        aria-label="Toggle Pomodoro Timer"
        aria-expanded={isOpen}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
      </button>
    </div>
  );
}
