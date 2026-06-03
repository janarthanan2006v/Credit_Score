"use client";

import React from 'react';
import Link from 'next/link';
import { CreditScoreGauge } from '@/components/visuals/credit-score-gauge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { 
  TrendingUp, 
  Wallet, 
  CreditCard, 
  Landmark, 
  FileText, 
  Lightbulb 
} from 'lucide-react';
import { cn } from '@/lib/utils';

const scoreHistory = [
  { name: 'Jan', score: 710 },
  { name: 'Feb', score: 715 },
  { name: 'Mar', score: 708 },
  { name: 'Apr', score: 725 },
  { name: 'May', score: 742 },
  { name: 'Jun', score: 738 },
  { name: 'Jul', score: 755 },
  { name: 'Aug', score: 782 },
];

const debtData = [
  { name: 'EMI', value: 45000 },
  { name: 'Savings', value: 85000 },
  { name: 'Lifestyle', value: 20000 },
];

const COLORS = ['hsl(var(--primary))', 'hsl(var(--secondary))', 'hsl(var(--accent))'];

export default function Dashboard() {
  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <Card className="lg:col-span-8 overflow-hidden relative border-primary/20 bg-primary/5">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent pointer-events-none" />
          <CardContent className="p-8 relative">
            <div className="flex flex-col md:flex-row items-center gap-12">
              <div className="flex-1 space-y-4">
                <Badge className="bg-green-500 text-white border-none">Score Improved</Badge>
                <h2 className="text-3xl font-headline font-bold">Excellent credit, John!</h2>
                <p className="text-muted-foreground max-w-md">
                  Your score increased by <span className="text-green-500 font-bold">+27 pts</span> this month. 
                  You're in the top 5% of all applicants.
                </p>
                <div className="flex gap-4 pt-4">
                  <Link href="/dashboard/calculator">
                    <Button className="bg-primary hover:bg-primary/90">Recalculate AI Score</Button>
                  </Link>
                  <Link href="/dashboard/reports">
                    <Button variant="outline">View Detailed Report</Button>
                  </Link>
                </div>
              </div>
              <CreditScoreGauge score={782} className="shrink-0" />
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-4 border-accent/20">
          <CardHeader>
            <CardTitle className="text-lg">Quick Stats</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/10 text-primary">
                  <Wallet className="w-4 h-4" />
                </div>
                <span className="text-sm font-medium">Income</span>
              </div>
              <span className="font-code font-semibold">₹1,25,000</span>
            </div>
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-destructive/10 text-destructive">
                  <Landmark className="w-4 h-4" />
                </div>
                <span className="text-sm font-medium">Monthly Debt</span>
              </div>
              <span className="font-code font-semibold">₹45,000</span>
            </div>
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-secondary/10 text-secondary">
                  <CreditCard className="w-4 h-4" />
                </div>
                <span className="text-sm font-medium">Utilization</span>
              </div>
              <span className="font-code font-semibold">22%</span>
            </div>
            <Separator />
            <div className="pt-2">
              <p className="text-xs text-muted-foreground uppercase font-bold tracking-widest mb-1">DTI Ratio</p>
              <div className="flex items-center gap-4">
                <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-primary w-[36%]" />
                </div>
                <span className="text-sm font-code font-bold">36%</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex justify-between items-start">
              <div>
                <CardTitle>Credit Score Trend</CardTitle>
                <CardDescription>12-month performance overview</CardDescription>
              </div>
              <Badge variant="outline" className="gap-1 border-green-500/50 text-green-500">
                <TrendingUp className="w-3 h-3" />
                +8.2% Growth
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="h-[300px] pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={scoreHistory}>
                <defs>
                  <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--muted))" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: 'hsl(var(--muted-foreground))', fontSize: 12}} dy={10} />
                <YAxis hide domain={[600, 900]} />
                <Tooltip 
                  contentStyle={{backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))'}}
                  labelStyle={{color: 'hsl(var(--foreground))', fontWeight: 'bold'}}
                />
                <Area type="monotone" dataKey="score" stroke="hsl(var(--primary))" strokeWidth={3} fillOpacity={1} fill="url(#colorScore)" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Debt Composition</CardTitle>
            <CardDescription>Monthly allocation</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px] flex flex-col items-center justify-center">
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={debtData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {debtData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="w-full space-y-2 mt-4">
              {debtData.map((item, i) => (
                <div key={item.name} className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{backgroundColor: COLORS[i]}} />
                    <span className="text-xs text-muted-foreground">{item.name}</span>
                  </div>
                  <span className="text-xs font-bold font-code">₹{item.value.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { icon: CreditCard, label: "Loan Eligibility", href: "/dashboard/loans", color: "bg-primary" },
          { icon: TrendingUp, label: "View Risk Report", href: "/dashboard/risk", color: "bg-secondary" },
          { icon: Lightbulb, label: "AI Recommendations", href: "/dashboard/recommendations", color: "bg-accent" },
          { icon: FileText, label: "Download PDF", href: "/dashboard/reports", color: "bg-muted text-foreground" },
        ].map((action, i) => (
          <Link key={i} href={action.href} className="w-full">
            <Button variant="outline" className="h-24 w-full flex flex-col items-center justify-center gap-2 hover:bg-accent group">
              <div className={cn("p-2 rounded-lg transition-transform group-hover:scale-110", action.color, action.label === "Download PDF" ? "" : "text-white")}>
                <action.icon className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold uppercase tracking-widest">{action.label}</span>
            </Button>
          </Link>
        ))}
      </div>
    </div>
  );
}
