"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { CheckCircle2, XCircle, Clock, Info } from 'lucide-react';

export default function LoansPage() {
  const loanTypes = [
    { name: "Personal Loan", status: "Pre-Approved", probability: 98, limit: "₹15,00,000", rate: "10.5%" },
    { name: "Home Loan", status: "High Probability", probability: 85, limit: "₹85,00,000", rate: "8.75%" },
    { name: "Car Loan", status: "Pre-Approved", probability: 95, limit: "₹25,00,000", rate: "9.2%" },
    { name: "Credit Card", status: "Eligible", probability: 99, limit: "₹5,00,000", rate: "N/A" },
    { name: "Business Loan", status: "Medium Probability", probability: 65, limit: "₹50,00,000", rate: "12.5%" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-headline font-bold">Loan Eligibility Intelligence</h1>
        <p className="text-muted-foreground">AI-driven assessment of your borrowing capacity across multiple credit products.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loanTypes.map((loan, i) => (
          <Card key={i} className="hover:border-primary/50 transition-colors">
            <CardHeader className="pb-2">
              <div className="flex justify-between items-start">
                <CardTitle className="text-lg">{loan.name}</CardTitle>
                <Badge variant={loan.status === "Pre-Approved" ? "default" : "outline"} className={loan.status === "Pre-Approved" ? "bg-green-500 text-white" : ""}>
                  {loan.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-1">
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-muted-foreground">Approval Probability</span>
                  <span className="font-bold">{loan.probability}%</span>
                </div>
                <Progress value={loan.probability} className="h-1.5" />
              </div>
              <div className="grid grid-cols-2 gap-4 pt-2">
                <div>
                  <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Max Limit</p>
                  <p className="font-code font-bold text-primary">{loan.limit}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Est. Rate</p>
                  <p className="font-code font-bold text-secondary">{loan.rate}</p>
                </div>
              </div>
              <Button className="w-full mt-2" variant="outline">Check Offers</Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="bg-primary/5 border-primary/20">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Info className="w-5 h-5 text-primary" />
            Why your eligibility is high
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
            <p className="text-sm">Low debt-to-income ratio (36%) indicates high repayment capacity.</p>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
            <p className="text-sm">Consistent on-time payment history over 10 years builds immense trust.</p>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
            <p className="text-sm">Diversified credit mix shows responsible management of various loan types.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
