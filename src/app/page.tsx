import React from 'react';
import Link from 'next/link';
import { ThreeGlobe } from '@/components/visuals/three-globe';
import { CreditScoreGauge } from '@/components/visuals/credit-score-gauge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, Target, ShieldCheck, AlertTriangle, Lightbulb, Zap, BarChart3 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function LandingPage() {
  return (
    <div className="relative min-h-screen overflow-hidden selection:bg-accent selection:text-accent-foreground">
      <ThreeGlobe />
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 p-6 flex justify-between items-center backdrop-blur-md bg-transparent/10 border-b border-white/10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center font-bold text-white">C</div>
          <span className="font-headline text-xl font-bold tracking-tight text-white">CreditWise AI</span>
        </div>
        <div className="flex items-center gap-6">
          <Link href="/login" className="text-sm font-medium text-white/70 hover:text-white transition-colors">Login</Link>
          <Link href="/register">
            <Button variant="default" className="bg-primary hover:bg-primary/90 text-white border-none">
              Get Started
            </Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="container mx-auto px-6 pt-32 pb-20 relative z-10 flex flex-col items-center justify-center text-center">
        <Badge variant="outline" className="mb-6 border-accent/50 text-accent font-medium bg-accent/5 py-1 px-4">
          Next-Gen AI Underwriting
        </Badge>
        <h1 className="font-headline text-5xl md:text-7xl font-bold max-w-4xl text-white mb-8 leading-tight">
          Precision <span className="text-accent">Credit Intelligence</span> for the Modern Era
        </h1>
        <p className="font-body text-lg md:text-xl text-white/60 max-w-2xl mb-12">
          Harness the power of neural risk modeling and real-time behavioral analytics to unlock financial opportunities.
        </p>

        <div className="flex flex-col md:flex-row gap-6 mb-24">
          <Link href="/register">
            <Button size="lg" className="h-14 px-8 text-lg font-semibold bg-primary hover:bg-primary/90">
              Check My Credit Score <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
          <Button size="lg" variant="outline" className="h-14 px-8 text-lg font-semibold border-white/20 text-white hover:bg-white/5">
            Enterprise Demo
          </Button>
        </div>

        {/* Hero Score Preview */}
        <div className="relative p-12 glass-card rounded-3xl w-full max-w-md animate-in fade-in slide-in-from-bottom-10 duration-1000">
           <CreditScoreGauge score={782} />
           <div className="mt-8 flex justify-between gap-4">
             <div className="text-left">
               <p className="text-xs text-white/40 uppercase font-bold">Accuracy</p>
               <p className="text-lg font-code text-white">99.2%</p>
             </div>
             <div className="text-left">
               <p className="text-xs text-white/40 uppercase font-bold">Latency</p>
               <p className="text-lg font-code text-white">42ms</p>
             </div>
             <div className="text-left">
               <p className="text-xs text-white/40 uppercase font-bold">Confidence</p>
               <p className="text-lg font-code text-white">High</p>
             </div>
           </div>
        </div>
      </main>

      {/* Features Grid */}
      <section className="container mx-auto px-6 py-24 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { icon: Target, title: "Score Prediction", desc: "Advanced ML models trained on 50+ financial variables." },
            { icon: BarChart3, title: "Loan Eligibility", desc: "Instant eligibility across 5 loan categories in real-time." },
            { icon: ShieldCheck, title: "Risk Analysis", desc: "Multi-dimensional risk scoring with deep heatmaps." },
            { icon: AlertTriangle, title: "Fraud Detection", desc: "Real-time behavioral anomaly detection system." },
            { icon: Lightbulb, title: "AI Recommendations", desc: "Personalized financial improvement suggestions." },
            { icon: Zap, title: "Explainable AI", desc: "Understand exactly why your score changed instantly." },
          ].map((feature, i) => (
            <Card key={i} className="glass-card hover:border-accent/50 transition-all group overflow-hidden border-white/10 bg-white/5">
              <CardContent className="p-8">
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center mb-6 group-hover:bg-primary/40 transition-colors">
                  <feature.icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-headline text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{feature.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="container mx-auto px-6 py-12 border-t border-white/10 relative z-10 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-primary rounded flex items-center justify-center font-bold text-white text-xs">C</div>
          <span className="font-headline font-bold text-white">CreditWise AI</span>
        </div>
        <p className="text-white/40 text-sm">© 2025 CreditWise AI. Production-Ready Fintech Specification.</p>
        <div className="flex gap-6 text-white/40 text-sm">
          <Link href="#" className="hover:text-white transition-colors">Privacy</Link>
          <Link href="#" className="hover:text-white transition-colors">Terms</Link>
          <Link href="#" className="hover:text-white transition-colors">Security</Link>
        </div>
      </footer>
    </div>
  );
}
