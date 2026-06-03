"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { FileText, Download, Calendar, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';

export default function ReportsPage() {
  const reports = [
    { id: "REP-2025-08", date: "Aug 15, 2025", type: "Monthly Credit Analysis", status: "Generated", score: 782 },
    { id: "REP-2025-07", date: "Jul 15, 2025", type: "Monthly Credit Analysis", status: "Archive", score: 755 },
    { id: "REP-2025-06", date: "Jun 15, 2025", type: "Monthly Credit Analysis", status: "Archive", score: 738 },
    { id: "ANN-2024", date: "Jan 02, 2025", type: "Annual Financial Summary", status: "Archive", score: 710 },
  ];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-headline font-bold">Financial Reports</h1>
          <p className="text-muted-foreground">Historical records and AI-generated financial dossiers.</p>
        </div>
        <Button className="gap-2">
          <FileText className="w-4 h-4" />
          Request Custom Report
        </Button>
      </div>

      <div className="flex items-center gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search reports by ID or type..." className="pl-10" />
        </div>
        <Button variant="outline" className="gap-2">
          <Calendar className="w-4 h-4" />
          Date Range
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Generated Dossiers</CardTitle>
          <CardDescription>Comprehensive breakdowns of your credit history and risk modeling.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Report ID</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Score Index</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {reports.map((report) => (
                <TableRow key={report.id}>
                  <TableCell className="font-code font-medium">{report.id}</TableCell>
                  <TableCell>{report.date}</TableCell>
                  <TableCell>{report.type}</TableCell>
                  <TableCell>
                    <span className="font-bold">{report.score}</span>
                  </TableCell>
                  <TableCell>
                    <Badge variant={report.status === "Generated" ? "default" : "outline"}>
                      {report.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm" className="gap-2 hover:text-primary">
                      <Download className="w-4 h-4" />
                      Download PDF
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
