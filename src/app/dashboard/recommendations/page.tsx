"use client";

import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Sparkles, ArrowRight, TrendingUp, CheckCircle2 } from 'lucide-react';
import { generatePersonalizedFinancialRecommendations, PersonalizedFinancialRecommendationsOutput } from '@/ai/flows/personalized-financial-recommendations';

export default function RecommendationsPage() {
  const [recommendations, setRecommendations] = useState<PersonalizedFinancialRecommendationsOutput>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchRecs() {
      try {
        const result = await generatePersonalizedFinancialRecommendations({
          currentCreditScore: 782,
          monthlyIncome: 125000,
          totalExistingDebt: 45000,
          numberOfActiveLoans: 2,
          creditUtilization: 22,
          paymentHistory: 98,
          employmentStabilityYears: 5,
          creditHistoryLengthYears: 10,
          savingsBalance: 150000,
          numberOfCreditInquiries: 1,
          hasDefaults: false,
          hasBankruptcy: false,
          riskCategory: 'Low'
        });
        setRecommendations(result);
      } catch (e) {
        console.error("Failed to load recs", e);
      } finally {
        setLoading(false);
      }
    }
    fetchRecs();
  }, []);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-headline font-bold">AI Financial Insights</h1>
        <p className="text-muted-foreground">Personalized strategies to optimize your credit health and financial standing.</p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <Card key={i} className="animate-pulse bg-muted h-[240px]" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recommendations.map((rec, i) => (
            <Card key={rec.id} className="relative overflow-hidden group hover:border-primary/50 transition-all">
              <div className="absolute top-0 right-0 p-4">
                <span className="text-2xl">{rec.icon}</span>
              </div>
              <CardHeader>
                <Badge variant={rec.priority === 'High' ? 'destructive' : 'outline'} className="w-fit mb-2">
                  {rec.priority} Priority
                </Badge>
                <CardTitle className="text-lg leading-snug">{rec.title}</CardTitle>
                <CardDescription className="text-xs font-semibold text-primary uppercase tracking-wider">
                  {rec.category}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  {rec.description}
                </p>
                <div className="flex items-center gap-2 p-2 rounded bg-success/10 border border-success/20">
                  <TrendingUp className="w-4 h-4 text-success" />
                  <span className="text-xs font-bold text-success">Potential: {rec.expectedScoreImpact}</span>
                </div>
                <Button variant="ghost" className="w-full justify-between group/btn text-sm p-0 h-auto hover:bg-transparent hover:text-primary">
                  Learn how to implement <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
