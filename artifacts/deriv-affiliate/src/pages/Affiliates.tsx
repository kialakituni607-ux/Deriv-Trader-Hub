import { useGetReferrals } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Copy, Users, DollarSign, Award, ArrowUpRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { format } from "date-fns";

export default function Affiliates() {
  const { data: refData, isLoading } = useGetReferrals();
  const { toast } = useToast();

  const handleCopyLink = () => {
    if (refData?.affiliateLink) {
      navigator.clipboard.writeText(refData.affiliateLink);
      toast({
        title: "Link copied!",
        description: "Affiliate link copied to clipboard.",
        className: "bg-success text-success-foreground",
      });
    }
  };

  const activeCount = refData?.referrals?.filter(r => r.status === 'active').length || 0;

  return (
    <div className="container mx-auto p-4 md:p-6 lg:p-8 max-w-7xl">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-white tracking-tight">Affiliate Program</h1>
          <p className="text-muted-foreground mt-1">Manage your referrals and track commissions</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Link Card */}
        <Card className="lg:col-span-2 bg-gradient-to-br from-card/80 to-primary/5 backdrop-blur-md border-primary/20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px] pointer-events-none" />
          <CardHeader>
            <CardTitle className="text-xl">Your Referral Link</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4 max-w-lg">
              Share this link with your audience. You'll earn commissions on every trade made by users who sign up through your link.
            </p>
            <div className="flex gap-2">
              <div className="flex-1 bg-black/40 border border-white/10 rounded-lg px-4 py-3 font-mono text-sm text-primary/80 overflow-x-auto whitespace-nowrap">
                {isLoading ? "Loading link..." : (refData?.affiliateLink || "https://binarytool.com/ref/...")}
              </div>
              <Button onClick={handleCopyLink} className="h-auto bg-primary hover:bg-primary/90 text-primary-foreground box-glow shrink-0">
                <Copy className="w-4 h-4 mr-2" /> Copy
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <Card className="bg-card/40 backdrop-blur-md border-white/10">
          <CardContent className="p-6 flex flex-col justify-center h-full">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-accent" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Commission</p>
                <h3 className="text-2xl font-mono font-bold text-white text-glow-accent">
                  ${refData?.totalCommission?.toFixed(2) || "0.00"}
                </h3>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Active Referrals</p>
                <h3 className="text-2xl font-mono font-bold text-white text-glow">
                  {activeCount}
                </h3>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Referrals List */}
      <Card className="bg-card/40 backdrop-blur-md border-white/10">
        <CardHeader>
          <CardTitle className="text-lg font-medium flex items-center">
            <Award className="w-5 h-5 mr-2 text-muted-foreground" /> 
            Network Members
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-muted-foreground uppercase bg-white/5">
                <tr>
                  <th className="px-4 py-3 font-medium rounded-tl-lg">User ID</th>
                  <th className="px-4 py-3 font-medium">Joined Date</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium text-right rounded-tr-lg">Commission Generated</th>
                </tr>
              </thead>
              <tbody>
                {isLoading ? (
                  <tr><td colSpan={4} className="text-center py-8 text-muted-foreground">Loading referrals...</td></tr>
                ) : refData?.referrals && refData.referrals.length > 0 ? (
                  refData.referrals.map((ref) => (
                    <tr key={ref.id} className="border-b border-white/5 hover:bg-white/[0.02]">
                      <td className="px-4 py-3 font-mono font-medium">{ref.loginid}</td>
                      <td className="px-4 py-3 text-muted-foreground">{format(new Date(ref.joinedAt), "MMM dd, yyyy")}</td>
                      <td className="px-4 py-3">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                          ref.status === 'active' ? 'bg-success/10 text-success' : 'bg-white/5 text-muted-foreground'
                        }`}>
                          {ref.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 font-mono text-right text-success">
                        +${ref.commission.toFixed(2)}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="px-4 py-12 text-center text-muted-foreground flex flex-col items-center justify-center w-full">
                      <Users className="w-12 h-12 mb-3 opacity-20" />
                      <p>You haven't referred anyone yet.</p>
                      <p className="text-xs mt-1">Share your link to start earning!</p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
