"use client";

import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { aiRiskProfileNarrative } from '@/ai/flows/ai-risk-profile-narrative';
import { Loader2, ShieldCheck, ShieldAlert, Zap, BarChart3, TrendingUp } from 'lucide-react';

export default function RiskAnalysisPage() {
  const [narrative, setNarrative] = useState<string>('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchNarrative() {
      try {
        const result = await aiRiskProfileNarrative({
          overallRisk: 12,
          riskTier: 'Low',
          financialRisk: 8,
          behavioralRisk: 5,
          marketRisk: 15,
          creditScore: 782
        });
        setNarrative(result.narrative);
      } catch (e) {
        console.error("Narrative failed", e);
      } finally {
        setLoading(false);
      }
    }
    fetchNarrative();
  }, []);

  const riskMetrics = [
    { label: "Financial Stability", value: 92, status: "Excellent" },
    { label: "Behavioral Patterns", value: 95, status: "Very Good" },
    { label: "Market Resilience", value: 85, status: "Good" },
    { label: "Debt Capacity", value: 78, status: "Satisfactory" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-headline font-bold">Multi-Dimensional Risk Profile</h1>
        <p className="text-muted-foreground">Neural assessment of your financial reliability and risk tiering.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 border-primary/20 bg-primary/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-primary" />
              AI Risk Narrative
            </CardTitle>
            <CardDescription>Synthesized overview of your financial risk factors.</CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="flex items-center gap-2 text-muted-foreground italic">
                <Loader2 className="w-4 h-4 animate-spin" />
                Processing risk vectors...
              </div>
            ) : (
              <p className="text-lg leading-relaxed text-foreground/80 font-medium italic border-l-4 border-primary pl-6">
                "{narrative}"
              </p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Risk Tier Status</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center justify-center p-8 space-y-4">
            <div className="w-24 h-24 rounded-full bg-green-500/10 flex items-center justify-center border-4 border-green-500/30">
              <ShieldCheck className="w-12 h-12 text-green-500" />
            </div>
            <div className="text-center">
              <h3 className="text-2xl font-bold text-green-500">Tier: Low</h3>
              <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold">Confidence: 98.4%</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {riskMetrics.map((metric, i) => (
          <Card key={i}>
            <CardContent className="p-6 space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-xs text-muted-foreground font-bold uppercase">{metric.label}</span>
                <Badge variant="outline" className="text-[10px]">{metric.status}</Badge>
              </div>
              <div className="text-3xl font-code font-bold text-primary">{metric.value}%</div>
              <div className="w-full h-1 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-primary" style={{ width: `${metric.value}%` }} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
