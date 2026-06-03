"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { 
  Trophy, 
  Gift, 
  Star, 
  Zap, 
  CheckCircle2, 
  ArrowRight, 
  CreditCard,
  Percent,
  Clock
} from 'lucide-react';

export default function RewardsPage() {
  const points = 2450;
  const nextTierPoints = 5000;
  const progress = (points / nextTierPoints) * 100;

  const achievements = [
    { title: "Perfect Payer", description: "12 months of on-time payments", icon: CheckCircle2, status: "Unlocked" },
    { title: "Debt Slayer", description: "Reduced total debt by 20%", icon: Zap, status: "Unlocked" },
    { title: "Credit Sage", description: "Reached a score of 750+", icon: Trophy, status: "Unlocked" },
    { title: "Future Planner", description: "Maintained an emergency fund for 6 months", icon: Star, status: "In Progress" },
  ];

  const redeemableOffers = [
    { 
      title: "Interest Rate Reduction", 
      cost: "5,000 pts", 
      benefit: "0.5% off any loan rate", 
      icon: Percent,
      category: "Banking" 
    },
    { 
      title: "Credit Pro Subscription", 
      cost: "1,200 pts", 
      benefit: "3 months premium analysis", 
      icon: CreditCard,
      category: "Subscription"
    },
    { 
      title: "Fast-Track Approval", 
      cost: "2,500 pts", 
      benefit: "Priority loan processing", 
      icon: Clock,
      category: "Service"
    }
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-headline font-bold">CreditWise Rewards</h1>
        <p className="text-muted-foreground">Turn your financial discipline into tangible benefits and exclusive offers.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Points Overview */}
        <Card className="lg:col-span-1 bg-primary text-primary-foreground border-none shadow-xl overflow-hidden relative">
          <div className="absolute -right-8 -top-8 w-32 h-32 bg-white/10 rounded-full blur-3xl" />
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trophy className="w-5 h-5" />
              Your Balance
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-5xl font-code font-bold">{points.toLocaleString()}</div>
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold uppercase tracking-widest opacity-80">
                <span>Gold Tier Progress</span>
                <span>{points} / {nextTierPoints}</span>
              </div>
              <Progress value={progress} className="h-2 bg-white/20" />
            </div>
            <p className="text-sm opacity-70">
              You're {nextTierPoints - points} points away from the Gold Tier! 
              Gold members enjoy 1% lower interest rates on personal loans.
            </p>
          </CardContent>
        </Card>

        {/* Achievement Badges */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Star className="w-5 h-5 text-accent" />
              Achievements & Milestones
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {achievements.map((ach, i) => (
                <div key={i} className="flex items-center gap-4 p-4 rounded-xl border bg-muted/20 hover:bg-muted/30 transition-colors">
                  <div className={cn(
                    "p-2 rounded-lg",
                    ach.status === "Unlocked" ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"
                  )}>
                    <ach.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold">{ach.title}</h4>
                    <p className="text-xs text-muted-foreground">{ach.description}</p>
                    {ach.status === "Unlocked" && (
                      <Badge variant="secondary" className="mt-1 text-[10px] bg-success/20 text-success border-none">
                        +500 PTS
                      </Badge>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Rewards Marketplace */}
      <div className="space-y-6">
        <h2 className="text-2xl font-headline font-bold">Marketplace</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {redeemableOffers.map((offer, i) => (
            <Card key={i} className="group hover:border-primary/50 transition-all cursor-pointer overflow-hidden">
              <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                  <div className="p-2 rounded-lg bg-accent/10 text-accent group-hover:scale-110 transition-transform">
                    <offer.icon className="w-5 h-5" />
                  </div>
                  <Badge variant="outline" className="text-[10px] uppercase font-bold tracking-tighter">
                    {offer.category}
                  </Badge>
                </div>
                <CardTitle className="text-base pt-2">{offer.title}</CardTitle>
                <CardDescription className="text-xs font-bold text-primary font-code">
                  COST: {offer.cost}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">{offer.benefit}</p>
                <Button className="w-full h-9 group/btn" variant="outline">
                  Redeem Points <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <Card className="bg-accent/5 border-accent/20">
        <CardContent className="p-8 flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
          <div className="p-4 rounded-2xl bg-accent text-accent-foreground shadow-2xl">
            <Gift className="w-12 h-12" />
          </div>
          <div className="flex-1 space-y-2">
            <h3 className="text-xl font-bold">Refer a Friend, Get 1,000 Points</h3>
            <p className="text-muted-foreground text-sm">
              Help your friends build better credit. When they sign up and complete their first calculation, 
              you both get 1,000 CreditWise points.
            </p>
          </div>
          <Button className="bg-accent hover:bg-accent/90 text-accent-foreground border-none">
            Share Link
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

import { cn } from '@/lib/utils';
