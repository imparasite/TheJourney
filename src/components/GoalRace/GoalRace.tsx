"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { goalRace, profile } from "@/data/content";
import { useMediaQuery, usePrefersReducedMotion } from "@/lib/hooks";
import { EASE_OUT } from "@/lib/motion";
import { RaceScene } from "./RaceScene";
import { RoomScene } from "./RoomScene";
import { raceSound } from "./sound";

const STORY = goalRace.story;
const RACE = STORY.length - 1;

export function GoalRace() {
  const reduce = usePrefersReducedMotion();
  const compact = !useMediaQuery("(min-width: 768px)", true);

  const [step, setStep] = useState(0);
  const [run, setRun] = useState(0);
  const [spurt, setSpurt] = useState(false);
  const timers = useRef<number[]>([]);
  const sprintRef = useRef(false);
  const dayRef = useRef<HTMLSpanElement>(null);
  const gapRef = useRef<HTMLSpanElement>(null);

  const clearTimers = () => {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
  };

  // Play the story: each scene hands over to the next after its duration.
  useEffect(() => {
    if (reduce) return;
    let at = 0;
    for (let i = 1; i < STORY.length; i++) {
      at += STORY[i - 1].ms;
      const next = i;
      timers.current.push(window.setTimeout(() => setStep(next), at));
    }
    return clearTimers;
  }, [run, reduce]);

  const current = reduce ? RACE : step;
  const stage = STORY[current].stage;
  const racing = stage === "race";

  const replay = () => {
    clearTimers();
    setStep(0);
    setRun((r) => r + 1);
  };
  const skip = () => {
    clearTimers();
    setStep(RACE);
  };

  // Sound is off until the visitor turns it on (browsers block audio before a click anyway).
  const [soundOn, setSoundOn] = useState(false);
  const toggleSound = () => {
    if (soundOn) raceSound.disable();
    else raceSound.enable();
    setSoundOn(!soundOn);
  };
  useEffect(() => () => raceSound.disable(), []);

  // Scene sounds: snoring, khat-khat knocks, the door. (The race loop plays its own footsteps.)
  useEffect(() => {
    if (!soundOn) return;
    const ids: number[] = [];
    const every = (ms: number, fn: () => void) => {
      fn();
      ids.push(window.setInterval(fn, ms));
    };
    if (stage === "sleep") every(2400, () => raceSound.snore());
    if (stage === "knock") every(1200, () => raceSound.knock());
    if (stage === "snooze") {
      every(1200, () => raceSound.knock(true));
      every(2400, () => raceSound.snore());
    }
    if (stage === "open") ids.push(window.setTimeout(() => raceSound.door(), 100));
    return () => ids.forEach((id) => (window.clearInterval(id), window.clearTimeout(id)));
  }, [stage, soundOn, run]);

  const onSpurt = useCallback(() => {
    setSpurt(true);
    window.setTimeout(() => setSpurt(false), 2200);
  }, []);

  // Hold Space to sprint during the race.
  useEffect(() => {
    if (!racing) return;
    const down = (e: KeyboardEvent) => {
      if (e.code !== "Space") return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "BUTTON" || tag === "A") return; // let Space activate focused controls
      e.preventDefault();
      sprintRef.current = true;
    };
    const up = (e: KeyboardEvent) => {
      if (e.code === "Space") sprintRef.current = false;
    };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      sprintRef.current = false;
    };
  }, [racing]);

  const startSprint = () => (sprintRef.current = true);
  const stopSprint = () => (sprintRef.current = false);

  return (
    <main id="main" className="flex min-h-dvh flex-col bg-[#141414] text-[#ece6da]">
      {/* top bar */}
      <header className="shell flex h-16 flex-none items-center justify-between md:h-20">
        <Link href="/" className="group flex items-center gap-3" aria-label={goalRace.back}>
          <span aria-hidden="true" className="text-lg transition-transform group-hover:-translate-x-1">
            ←
          </span>
          <span className="font-script text-4xl leading-none">{profile.name}</span>
        </Link>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleSound}
            aria-pressed={soundOn}
            aria-label={soundOn ? goalRace.soundOff : goalRace.soundOn}
            title={soundOn ? goalRace.soundOff : goalRace.soundOn}
            className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
              soundOn ? "border-[#f2c14e] bg-[#f2c14e]/15 text-[#f2c14e]" : "border-white/25 hover:bg-white/10"
            }`}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 9h4l5-4v14l-5-4H4z" />
              {soundOn ? <path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" /> : <path d="M17 9l5 6M22 9l-5 6" />}
            </svg>
          </button>
          <button
            type="button"
            onClick={replay}
            className="whitespace-nowrap rounded-full border border-white/25 px-3 py-1.5 text-sm font-semibold transition-colors hover:bg-white/10 md:px-4"
          >
            <span aria-hidden="true" className="md:hidden">
              ↺ Replay
            </span>
            <span className="sr-only md:not-sr-only">{goalRace.replay}</span>
          </button>
          {!racing && (
            <button
              type="button"
              onClick={skip}
              className="whitespace-nowrap rounded-full bg-[#f2c14e] px-3 py-1.5 text-sm font-semibold text-[#141414] transition-transform hover:-translate-y-0.5 md:px-4"
            >
              <span aria-hidden="true" className="md:hidden">
                Skip →
              </span>
              <span className="sr-only md:not-sr-only">{goalRace.skip}</span>
            </button>
          )}
        </div>
      </header>

      <section aria-labelledby="race-title" className="shell flex flex-1 flex-col pb-8">
        <div className="mb-4 text-center md:mb-6">
          <h1 id="race-title" className="font-serif text-3xl font-semibold tracking-tight md:text-5xl">
            {goalRace.title}
          </h1>
          <p className="mt-1 font-hand text-xl text-[#b9b2a6] md:text-2xl">{goalRace.subtitle}</p>
        </div>

        {/* the stage */}
        <div
          className="relative w-full flex-none touch-none select-none overflow-hidden rounded-3xl border border-white/10 bg-[#141414] h-[min(125vw,58dvh)] md:h-[min(52vw,calc(100dvh-19rem))] md:min-h-[360px]"
          role="img"
          aria-label={STORY[current].text}
          onPointerDown={racing ? startSprint : undefined}
          onPointerUp={racing ? stopSprint : undefined}
          onPointerLeave={racing ? stopSprint : undefined}
          onPointerCancel={racing ? stopSprint : undefined}
        >
          <AnimatePresence mode="wait">
            {racing ? (
              <motion.div
                key={`race-${run}`}
                className="absolute inset-0"
                initial={reduce ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
              >
                <RaceScene compact={compact} still={reduce} sprintRef={sprintRef} dayRef={dayRef} gapRef={gapRef} onSpurt={onSpurt} />
              </motion.div>
            ) : (
              <motion.div
                key={`room-${run}`}
                className="absolute inset-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6 }}
              >
                <RoomScene stage={stage as Exclude<typeof stage, "race">} compact={compact} />
              </motion.div>
            )}
          </AnimatePresence>

          {/* race HUD */}
          {racing && (
            <div className="pointer-events-none absolute inset-x-0 top-0 flex justify-between p-4 font-hand text-xl md:p-6 md:text-2xl">
              <p>
                Day <span ref={dayRef}>1</span>
              </p>
              <div className="text-right">
                <p>
                  gap <span ref={gapRef}>30.0</span> m
                </p>
                <p className="text-[#f2c14e]">{goalRace.finish}</p>
              </div>
            </div>
          )}
          <AnimatePresence>
            {racing && spurt && (
              <motion.p
                key="spurt"
                className="pointer-events-none absolute inset-x-0 top-14 text-center font-hand text-2xl text-[#f2c14e] md:top-16 md:text-3xl"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                {goalRace.spurt}
              </motion.p>
            )}
          </AnimatePresence>

          {/* progress dots */}
          <ol className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2" aria-label="Story progress">
            {STORY.map((s, i) => (
              <li
                key={s.stage}
                aria-current={i === current ? "step" : undefined}
                className={`h-1.5 rounded-full transition-all duration-500 ${i === current ? "w-6 bg-[#f2c14e]" : i < current ? "w-1.5 bg-white/60" : "w-1.5 bg-white/20"}`}
              />
            ))}
          </ol>
        </div>

        {/* caption */}
        <div className="mx-auto mt-5 min-h-[4.5rem] max-w-2xl text-center" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.p
              key={`${run}-${current}`}
              className="font-serif text-lg italic leading-snug md:text-2xl"
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.5, ease: EASE_OUT }}
            >
              {STORY[current].text}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* race controls */}
        {racing && (
          <motion.div
            className="mt-3 flex flex-col items-center gap-2"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            {!reduce && (
              <>
                <button
                  type="button"
                  onPointerDown={startSprint}
                  onPointerUp={stopSprint}
                  onPointerLeave={stopSprint}
                  onPointerCancel={stopSprint}
                  onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && startSprint()}
                  onKeyUp={stopSprint}
                  onBlur={stopSprint}
                  className="touch-none select-none rounded-full bg-[#f2c14e] px-8 py-3.5 text-base font-bold text-[#141414] shadow-[0_0_40px_-8px_rgba(242,193,78,0.7)] transition-transform active:scale-95"
                >
                  {goalRace.sprintLabel} →
                </button>
                <p className="text-sm text-[#b9b2a6]">{goalRace.sprintHint}</p>
              </>
            )}
            <p className="mt-3 font-hand text-2xl text-[#ece6da]">{goalRace.moral}</p>
          </motion.div>
        )}

        {/* With reduced motion, the whole story is listed instead of played. */}
        {reduce && (
          <ol className="mx-auto mt-6 max-w-2xl list-decimal space-y-2 pl-6 text-[#b9b2a6]">
            {STORY.map((s) => (
              <li key={s.stage}>{s.text}</li>
            ))}
          </ol>
        )}
      </section>
    </main>
  );
}
