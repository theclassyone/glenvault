"use client";

import React, { createContext, useContext, useState, useEffect, useRef } from "react";

interface NoiseState {
  name: string;
  file: string;
  volume: number;
  isLooping: boolean;
  audio: HTMLAudioElement;
  currentTime: number;
  duration: number;
}

interface NoiseContextType {
  activeNoises: NoiseState[];
  addNoise: (name: string, file: string, type: string) => void;
  removeNoise: (file: string) => void;
  updateVolume: (file: string, volume: number) => void;
  toggleLoop: (file: string) => void;
  seek: (file: string, time: number) => void;
}

const NoiseContext = createContext<NoiseContextType | undefined>(undefined);

export function NoiseProvider({ children }: { children: React.ReactNode }) {
  const [activeNoises, setActiveNoises] = useState<NoiseState[]>([]);
  const noisesRef = useRef<NoiseState[]>([]);

  // Update refs when state changes for the animation loop
  useEffect(() => {
    noisesRef.current = activeNoises;
  }, [activeNoises]);

  // Animation loop to update timelines
  useEffect(() => {
    let rafId: number;
    const updateTimelines = () => {
      let changed = false;
      const nextNoises = noisesRef.current.map(n => {
        if (n.audio.currentTime !== n.currentTime) {
          changed = true;
          return { ...n, currentTime: n.audio.currentTime, duration: n.audio.duration || 0 };
        }
        return n;
      });

      if (changed) {
        setActiveNoises(nextNoises);
      }
      rafId = requestAnimationFrame(updateTimelines);
    };

    rafId = requestAnimationFrame(updateTimelines);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const addNoise = (name: string, file: string) => {
    if (activeNoises.find(n => n.file === file)) return;

    const audio = new Audio(`/noises/${file}`);
    audio.loop = true;
    audio.volume = 0.5;
    audio.play().catch(console.error);

    setActiveNoises(prev => [...prev, {
      name,
      file,
      volume: 0.5,
      isLooping: true,
      audio,
      currentTime: 0,
      duration: 0
    }]);
  };

  const removeNoise = (file: string) => {
    setActiveNoises(prev => {
      const noise = prev.find(n => n.file === file);
      if (noise) {
        noise.audio.pause();
        noise.audio.src = ""; // Cleanup
      }
      return prev.filter(n => n.file !== file);
    });
  };

  const updateVolume = (file: string, volume: number) => {
    setActiveNoises(prev => prev.map(n => {
      if (n.file === file) {
        n.audio.volume = volume;
        return { ...n, volume };
      }
      return n;
    }));
  };

  const toggleLoop = (file: string) => {
    setActiveNoises(prev => prev.map(n => {
      if (n.file === file) {
        n.audio.loop = !n.isLooping;
        return { ...n, isLooping: !n.isLooping };
      }
      return n;
    }));
  };

  const seek = (file: string, time: number) => {
    const noise = activeNoises.find(n => n.file === file);
    if (noise) {
      noise.audio.currentTime = time;
    }
  };

  return (
    <NoiseContext.Provider value={{ activeNoises, addNoise, removeNoise, updateVolume, toggleLoop, seek }}>
      {children}
    </NoiseContext.Provider>
  );
}

export const useNoises = () => {
  const context = useContext(NoiseContext);
  if (!context) throw new Error("useNoises must be used within a NoiseProvider");
  return context;
};
