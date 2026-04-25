import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabaseServer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, CreditCard, ShieldAlert, BarChart3 } from "lucide-react";

export default async function AdminDashboard() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  // Check for admin role
  const { data: adminUser } = await supabase
    .from("admin_users")
    .select("*")
    .eq("id", user?.id)
    .single();

  if (!adminUser) {
    redirect("/");
  }

  return (
    <div className="p-8 space-y-8 bg-zinc-950 min-h-screen text-white">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold font-outfit">Admin Dashboard</h1>
        <div className="text-sm text-zinc-500">System Status: <span className="text-green-500 font-bold">Healthy</span></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: "Total Users", value: "12,450", icon: Users, color: "text-blue-500" },
          { label: "Premium Subs", value: "840", icon: CreditCard, color: "text-[#0B7A3E]" },
          { label: "Monthly Revenue", value: "Rs 2.5L", icon: BarChart3, color: "text-[#B8860B]" },
          { label: "Fraud Alerts", value: "3", icon: ShieldAlert, color: "text-red-500" },
        ].map((stat) => (
          <Card key={stat.label} className="border-zinc-800 bg-zinc-900/50">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-zinc-500">{stat.label}</CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Activity Feed Placeholder */}
      <Card className="border-zinc-800 bg-zinc-900/30">
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b border-zinc-800 last:border-0">
                <div className="flex items-center gap-4">
                  <div className="h-8 w-8 rounded-full bg-zinc-800" />
                  <div>
                    <p className="text-sm font-medium">New premium subscription</p>
                    <p className="text-xs text-zinc-500">2 minutes ago</p>
                  </div>
                </div>
                <span className="text-xs font-mono text-[#0B7A3E]">+Rs 299</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
