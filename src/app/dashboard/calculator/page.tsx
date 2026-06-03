"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { CreditScoreGauge } from '@/components/visuals/credit-score-gauge';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Info, Sparkles, RefreshCw } from 'lucide-react';

export default function CalculatorPage() {
  const [loading, setLoading] = useState(false);
  const [score, setScore] = useState(725);
  
  // Form State
  const [values, setValues] = useState({
    income: 80000,
    debt: 20000,
    loans: 2,
    utilization: 35,
    history: 98,
    stability: 5,
    historyLen: 10,
    savings: 150000,
    inquiries: 1,
    defaults: 'no'
  });

  const handleCalculate = () => {
    setLoading(true);
    // Simulated prediction logic
    setTimeout(() => {
      const baseScore = 600;
      const incomeImpact = Math.min(values.income / 2000, 100);
      const debtImpact = Math.max(100 - (values.debt / (values.income + 1)) * 200, 0);
      const utilImpact = (100 - values.utilization) * 1.5;
      const historyImpact = values.history * 2;
      const final = Math.floor(Math.min(900, baseScore + incomeImpact + debtImpact + utilImpact + historyImpact - (values.inquiries * 10)));
      setScore(final);
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-headline font-bold">AI Credit Score Calculator</h1>
        <p className="text-muted-foreground">Adjust financial parameters to simulate real-time credit intelligence.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Input Panel */}
        <Card className="lg:col-span-7">
          <CardHeader>
            <CardTitle>Financial Parameters</CardTitle>
            <CardDescription>Enter your data to feed the ML underwriter.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label>Monthly Income (₹)</Label>
                <Input type="number" value={values.income} onChange={e => setValues({...values, income: +e.target.value})} />
              </div>
              <div className="space-y-2">
                <Label>Total Existing Debt (₹)</Label>
                <Input type="number" value={values.debt} onChange={e => setValues({...values, debt: +e.target.value})} />
              </div>
              <div className="space-y-2">
                <Label>Active Loans</Label>
                <Input type="number" value={values.loans} onChange={e => setValues({...values, loans: +e.target.value})} />
              </div>
              <div className="space-y-2">
                <Label>Savings Balance (₹)</Label>
                <Input type="number" value={values.savings} onChange={e => setValues({...values, savings: +e.target.value})} />
              </div>
            </div>

            <Separator />

            <div className="space-y-6">
              <div className="space-y-4">
                <div className="flex justify-between">
                  <Label>Credit Utilization</Label>
                  <span className="text-sm font-code text-primary font-bold">{values.utilization}%</span>
                </div>
                <Slider value={[values.utilization]} onValueChange={v => setValues({...values, utilization: v[0]})} max={100} step={1} />
              </div>

              <div className="space-y-4">
                <div className="flex justify-between">
                  <Label>Payment History (% On-Time)</Label>
                  <span className="text-sm font-code text-primary font-bold">{values.history}%</span>
                </div>
                <Slider value={[values.history]} onValueChange={v => setValues({...values, history: v[0]})} max={100} step={1} />
              </div>
            </div>

            <Separator />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label>Recent Inquiries (6m)</Label>
                <Input type="number" value={values.inquiries} onChange={e => setValues({...values, inquiries: +e.target.value})} />
              </div>
              <div className="space-y-3">
                <Label>Any Recent Defaults?</Label>
                <RadioGroup value={values.defaults} onValueChange={v => setValues({...values, defaults: v})} className="flex gap-4">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="yes" id="yes" />
                    <Label htmlFor="yes">Yes</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="no" id="no" />
                    <Label htmlFor="no">No</Label>
                  </div>
                </RadioGroup>
              </div>
            </div>

            <Button onClick={handleCalculate} disabled={loading} className="w-full h-12 bg-primary hover:bg-primary/90">
              {loading ? <RefreshCw className="animate-spin mr-2" /> : <Sparkles className="mr-2" />}
              Recalculate AI Score
            </Button>
          </CardContent>
        </Card>

        {/* Output Panel */}
        <div className="lg:col-span-5 space-y-6">
          <Card className="border-primary/20 bg-primary/5">
            <CardHeader className="text-center">
              <CardTitle className="text-xl">Simulation Result</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center">
              <CreditScoreGauge score={score} />
              <div className="w-full mt-12 space-y-4">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">Risk Tier</span>
                  <Badge className={score > 700 ? "bg-green-500" : "bg-orange-500"}>
                    {score > 750 ? "Very Low" : score > 650 ? "Low" : "Medium"}
                  </Badge>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">Loan Approval Probability</span>
                  <span className="font-code font-bold text-primary">{(score / 9.5).toFixed(1)}%</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">Estimated Interest Rate</span>
                  <span className="font-code font-bold text-secondary">{(15 - (score - 300) / 100).toFixed(2)}% p.a.</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Info className="w-4 h-4 text-primary" />
                Explainable AI Insights
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-3 rounded-lg bg-green-500/10 border border-green-500/20 text-xs flex gap-3">
                <span className="font-bold text-green-500">+42 pts</span>
                <p>Excellent payment history maintained consistently.</p>
              </div>
              <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-xs flex gap-3">
                <span className="font-bold text-destructive">-18 pts</span>
                <p>Credit utilization is slightly above the ideal 30% mark.</p>
              </div>
              <div className="p-3 rounded-lg bg-primary/10 border border-primary/20 text-xs flex gap-3">
                <span className="font-bold text-primary">+12 pts</span>
                <p>Strong employment stability adds to your reliability score.</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
