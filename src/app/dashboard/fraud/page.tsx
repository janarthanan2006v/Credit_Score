"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { 
  ShieldAlert, 
  ShieldCheck, 
  Eye, 
  AlertTriangle, 
  Search, 
  Zap, 
  Fingerprint, 
  Network 
} from 'lucide-react';
import { Progress } from '@/components/ui/progress';

export default function FraudDetectionPage() {
  const anomalies = [
    { 
      id: "ANM-9921", 
      type: "Unusual Location", 
      severity: "Medium", 
      time: "2 mins ago", 
      status: "Investigating",
      description: "Login attempt from unfamiliar IP range in Reykjavik, Iceland."
    },
    { 
      id: "ANM-9918", 
      type: "Velocity Attack", 
      severity: "High", 
      time: "1 hour ago", 
      status: "Blocked",
      description: "Multiple failed verification attempts within 30 seconds."
    },
    { 
      id: "ANM-9905", 
      type: "Behavioral Shift", 
      severity: "Low", 
      time: "4 hours ago", 
      status: "Resolved",
      description: "Transaction amount exceeds typical daily spending pattern by 300%."
    }
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-headline font-bold">Neural Fraud Intelligence</h1>
        <p className="text-muted-foreground">Real-time behavioral monitoring and anomaly detection powered by explainable AI.</p>
      </div>

      {/* Security Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-primary/5 border-primary/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-primary" />
              Security Health Score
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="text-3xl font-code font-bold text-primary">98.2%</div>
            <Progress value={98.2} className="h-1.5" />
            <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Status: Secure</p>
          </CardContent>
        </Card>

        <Card className="bg-destructive/5 border-destructive/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2 text-destructive">
              <AlertTriangle className="w-4 h-4" />
              Active Anomalies
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-code font-bold text-destructive">01</div>
            <p className="text-xs text-muted-foreground mt-2">One medium-severity event requires review.</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Zap className="w-4 h-4 text-accent" />
              AI Scanning Latency
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-code font-bold">14ms</div>
            <p className="text-xs text-muted-foreground mt-2">Operating at peak efficiency.</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Monitoring Table */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Recent Anomaly Logs</CardTitle>
            <CardDescription>Live feed of events flagged by the behavioral engine.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Type</TableHead>
                  <TableHead>Severity</TableHead>
                  <TableHead>Time</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {anomalies.map((anm) => (
                  <TableRow key={anm.id}>
                    <TableCell className="font-medium">{anm.type}</TableCell>
                    <TableCell>
                      <Badge variant={anm.severity === 'High' ? 'destructive' : 'outline'} className="text-[10px]">
                        {anm.severity}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground text-xs">{anm.time}</TableCell>
                    <TableCell>
                      <span className="flex items-center gap-1.5 text-xs">
                        <span className={anm.status === 'Blocked' ? 'text-destructive' : 'text-primary'}>●</span>
                        {anm.status}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm">
                        <Eye className="w-4 h-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* AI Insight Sidebar */}
        <div className="space-y-6">
          <Card className="border-accent/20">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Fingerprint className="w-5 h-5 text-accent" />
                Biometric Analysis
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground leading-relaxed">
                Our behavioral biometrics engine monitors typing cadence and mouse patterns. 
                <span className="text-accent font-bold"> Consistent profile match</span> found for the current session.
              </p>
              <div className="p-4 rounded-lg bg-accent/5 border border-accent/20">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-bold uppercase tracking-widest">Trust Index</span>
                  <span className="text-xs font-code font-bold">94/100</span>
                </div>
                <Progress value={94} className="h-1 bg-accent/20" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Network className="w-5 h-5 text-primary" />
                Graph Intelligence
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-green-500 shrink-0" />
                <p className="text-xs">No known botnets or proxy servers detected in path.</p>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-green-500 shrink-0" />
                <p className="text-xs">Device fingerprinting confirms primary registered hardware.</p>
              </div>
              <Button variant="outline" className="w-full text-xs font-bold uppercase tracking-widest">
                View Network Map
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
