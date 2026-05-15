"use client";

import { useState, useRef, useEffect } from "react";
import { Mic, Square, Loader2, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";

interface AudioRecorderProps {
  onRecordingComplete: (transcript: string) => void;
}

export function AudioRecorder({ onRecordingComplete }: AudioRecorderProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [transcript, setTranscript] = useState("");
  
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    // Initialize SpeechRecognition
    if (typeof window !== "undefined") {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        recognitionRef.current = new SpeechRecognition();
        recognitionRef.current.continuous = true;
        recognitionRef.current.interimResults = true;
        
        recognitionRef.current.onresult = (event: any) => {
          let currentTranscript = "";
          for (let i = 0; i < event.results.length; i++) {
            currentTranscript += event.results[i][0].transcript;
          }
          setTranscript(currentTranscript);
        };
      }
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, []);

  const startRecording = () => {
    setIsRecording(true);
    setTranscript("");
    setTimeElapsed(0);
    
    timerRef.current = setInterval(() => {
      setTimeElapsed((prev) => prev + 1);
    }, 1000);

    if (recognitionRef.current) {
      try {
        recognitionRef.current.start();
      } catch (e) {
        console.error("Speech recognition error:", e);
      }
    }
  };

  const stopRecording = () => {
    setIsRecording(false);
    if (timerRef.current) clearInterval(timerRef.current);
    
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }

    // Call the parent component with the final transcript
    if (transcript.trim().length > 0) {
      onRecordingComplete(transcript);
    } else {
      alert("No speech detected. Please make sure your microphone is working and you speak clearly.");
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <Card className="w-full max-w-2xl mx-auto border-2 border-primary/20 shadow-lg">
      <CardContent className="p-8 flex flex-col items-center gap-8">
        <div className="relative flex items-center justify-center w-32 h-32">
          {isRecording && (
            <motion.div
              className="absolute inset-0 rounded-full bg-primary/20"
              animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
          )}
          <div className={`w-24 h-24 rounded-full flex items-center justify-center shadow-inner transition-colors duration-500 ${isRecording ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
            <Mic className={`w-10 h-10 ${isRecording ? "animate-pulse" : ""}`} />
          </div>
        </div>

        <div className="text-center space-y-2">
          <h3 className="text-3xl font-mono tracking-widest font-semibold">
            {formatTime(timeElapsed)}
          </h3>
          <p className="text-sm text-muted-foreground uppercase tracking-widest font-medium">
            {isRecording ? "Recording in progress" : "Ready to record"}
          </p>
        </div>

        {isRecording && (
          <div className="w-full h-24 bg-muted/30 rounded-lg p-4 overflow-y-auto border border-border">
            <p className="text-sm text-foreground/80 italic">
              {transcript || "Listening..."}
            </p>
          </div>
        )}

        <div className="flex gap-4">
          {!isRecording ? (
            <Button 
              size="lg" 
              onClick={startRecording}
              className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 h-14 text-lg"
            >
              <Play className="w-5 h-5 mr-2" /> Start Recording
            </Button>
          ) : (
            <Button 
              size="lg" 
              variant="destructive"
              onClick={stopRecording}
              className="rounded-full px-8 h-14 text-lg animate-in slide-in-from-bottom-2"
            >
              <Square className="w-5 h-5 mr-2" /> Stop Recording
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
