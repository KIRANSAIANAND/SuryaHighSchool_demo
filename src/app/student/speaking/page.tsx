"use client";

import { useState } from "react";
import { AudioRecorder } from "@/components/speaking/AudioRecorder";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { MOCK_SPEAKING_TOPICS } from "@/data/mock-data";
import { Bot, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { Separator } from "@/components/ui/separator";

export default function SpeakingPractice() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [report, setReport] = useState<any>(null);
  
  // Select a random topic for the student
  const [topic] = useState(() => {
    const randomIndex = Math.floor(Math.random() * MOCK_SPEAKING_TOPICS.length);
    return MOCK_SPEAKING_TOPICS[randomIndex];
  });

  const handleRecordingComplete = async (transcript: string) => {
    setIsAnalyzing(true);
    setReport(null);
    
    try {
      const response = await fetch("/api/analyze-speech", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ transcript }),
      });
      
      const data = await response.json();
      setReport(data);
    } catch (error) {
      console.error("Error analyzing speech:", error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto pb-12">
      <div className="text-center space-y-2 mt-4">
        <h1 className="text-3xl font-extrabold tracking-tight">AI Speaking Practice</h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Improve your communication skills and conquer stage fear with real-time AI feedback.
        </p>
      </div>

      <Card className="bg-primary/5 border-primary/20 shadow-sm">
        <CardHeader className="text-center pb-4">
          <CardDescription className="uppercase tracking-widest font-semibold text-primary">Today's Topic</CardDescription>
          <CardTitle className="text-2xl sm:text-3xl leading-tight">"{topic.title}"</CardTitle>
        </CardHeader>
      </Card>

      {!report && !isAnalyzing && (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
          <AudioRecorder onRecordingComplete={handleRecordingComplete} />
        </div>
      )}

      {isAnalyzing && (
        <Card className="w-full max-w-2xl mx-auto border-2 border-primary/20 p-12 text-center shadow-lg">
          <div className="flex flex-col items-center gap-6">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center">
              <Bot className="w-10 h-10 text-primary animate-bounce" />
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-bold">Groq AI is analyzing your speech...</h3>
              <p className="text-muted-foreground">Evaluating confidence, fluency, and vocabulary.</p>
            </div>
            <Loader2 className="w-8 h-8 text-primary animate-spin" />
          </div>
        </Card>
      )}

      {report && (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-700">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-8 h-8 text-green-500" />
            <h2 className="text-2xl font-bold">Your AI Performance Report</h2>
          </div>
          
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="col-span-1 shadow-md">
              <CardHeader>
                <CardTitle className="text-lg">Score Breakdown</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm font-medium">
                    <span>Overall Score</span>
                    <span className="text-primary">{report.scores?.overall || 80}/100</span>
                  </div>
                  <Progress value={report.scores?.overall || 80} className="h-3" />
                </div>
                <Separator />
                <div className="space-y-4">
                  {[
                    { label: "Confidence", value: report.scores?.confidence },
                    { label: "Fluency", value: report.scores?.fluency },
                    { label: "Clarity", value: report.scores?.clarity },
                    { label: "Vocabulary", value: report.scores?.vocabulary },
                  ].map((stat, i) => (
                    <div key={i} className="space-y-1">
                      <div className="flex justify-between text-xs font-medium text-muted-foreground">
                        <span>{stat.label}</span>
                        <span>{stat.value || 75}%</span>
                      </div>
                      <Progress value={stat.value || 75} className="h-1.5 opacity-60" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="col-span-1 shadow-md">
              <CardHeader>
                <CardTitle className="text-lg">Detailed Feedback</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-4">
                  {report.feedback?.map((item: string, i: number) => (
                    <li key={i} className="flex gap-3 items-start">
                      <div className="mt-0.5 min-w-[20px]">
                        {i < 2 ? (
                          <CheckCircle2 className="w-5 h-5 text-green-500" />
                        ) : (
                          <AlertCircle className="w-5 h-5 text-amber-500" />
                        )}
                      </div>
                      <span className="text-sm leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}
