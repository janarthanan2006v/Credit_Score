"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { signOut } from 'firebase/auth';
import { useAuth } from '@/firebase';
import { 
  LayoutDashboard, 
  Calculator, 
  CreditCard, 
  ShieldAlert, 
  Lightbulb, 
  Trophy, 
  FileText, 
  Settings, 
  User, 
  LogOut,
  ChevronLeft,
  ChevronRight,
  TrendingUp
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useToast } from '@/hooks/use-toast';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard' },
  { icon: Calculator, label: 'Calculator', href: '/dashboard/calculator' },
  { icon: CreditCard, label: 'Loan Eligibility', href: '/dashboard/loans' },
  { icon: TrendingUp, label: 'Risk Analysis', href: '/dashboard/risk' },
  { icon: ShieldAlert, label: 'Fraud Detection', href: '/dashboard/fraud' },
  { icon: Lightbulb, label: 'Recommendations', href: '/dashboard/recommendations' },
  { icon: Trophy, label: 'Rewards', href: '/dashboard/rewards' },
  { icon: FileText, label: 'Reports', href: '/dashboard/reports' },
];

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const auth = useAuth();
  const { toast } = useToast();
  const [collapsed, setCollapsed] = React.useState(false);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      toast({
        title: "Signed out",
        description: "You have been successfully logged out.",
      });
      router.push('/login');
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Logout failed",
        description: error.message,
      });
    }
  };

  return (
    <aside className={cn(
      "h-screen flex flex-col transition-all duration-300 border-r border-border bg-card relative z-50",
      collapsed ? "w-20" : "w-64"
    )}>
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white font-bold shrink-0">C</div>
        {!collapsed && <span className="font-headline font-bold text-xl tracking-tight">CreditWise</span>}
      </div>

      <nav className="flex-1 px-3 space-y-1">
        {navItems.map((item) => (
          <Link key={item.href} href={item.href}>
            <div className={cn(
              "flex items-center gap-3 px-3 py-2 rounded-lg transition-all group",
              pathname === item.href 
                ? "bg-primary text-white" 
                : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
            )}>
              <item.icon className="w-5 h-5 shrink-0" />
              {!collapsed && <span className="text-sm font-medium">{item.label}</span>}
            </div>
          </Link>
        ))}
      </nav>

      <div className="mt-auto p-4 space-y-4">
        <Separator />
        
        <div className={cn(
          "flex items-center gap-3 p-2 rounded-lg hover:bg-accent transition-colors cursor-pointer",
          collapsed && "justify-center"
        )}>
          <Avatar className="w-8 h-8">
            <AvatarImage src="https://picsum.photos/seed/user/100/100" />
            <AvatarFallback>JD</AvatarFallback>
          </Avatar>
          {!collapsed && (
            <div className="flex flex-col">
              <span className="text-sm font-semibold">John Doe</span>
              <span className="text-xs text-muted-foreground">CW-847291</span>
            </div>
          )}
        </div>

        <Button 
          variant="ghost" 
          size="sm" 
          className={cn("w-full justify-start gap-3", collapsed && "justify-center")}
          onClick={handleLogout}
        >
          <LogOut className="w-5 h-5" />
          {!collapsed && <span>Logout</span>}
        </Button>
      </div>

      <button 
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-10 w-6 h-6 rounded-full bg-primary flex items-center justify-center text-white shadow-lg border border-border hover:scale-110 transition-transform"
      >
        {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
      </button>
    </aside>
  );
}
