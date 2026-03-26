import { Router, type IRouter, type Request, type Response } from "express";
import { db } from "@workspace/db";
import { usersTable } from "@workspace/db/schema";
import { eq } from "drizzle-orm";

const router: IRouter = Router();

router.get("/referrals", async (req: Request, res: Response) => {
  const session = (req as any).session;
  const loginid = session?.user?.loginid;
  const affiliateToken = session?.user?.affiliateToken;

  let affiliateLink = `https://track.deriv.com/_xxxxxxxxxxx.1/1/`;
  if (affiliateToken) {
    affiliateLink = `https://track.deriv.com/_${affiliateToken}.1/1/`;
  }

  if (!loginid) {
    res.json({
      referrals: [],
      totalCommission: 0,
      affiliateLink,
      affiliateToken: null,
    });
    return;
  }

  try {
    const referrals = await db
      .select()
      .from(usersTable)
      .where(eq(usersTable.referredBy, loginid));

    const referralData = referrals.map((u) => ({
      id: u.loginid,
      loginid: u.loginid,
      joinedAt: u.createdAt,
      totalTrades: 0,
      commission: 0,
      status: u.isActive ? "active" : "inactive",
    }));

    const totalCommission = referralData.reduce((sum, r) => sum + r.commission, 0);

    res.json({
      referrals: referralData,
      totalCommission,
      affiliateLink,
      affiliateToken: affiliateToken || null,
    });
  } catch (error) {
    req.log.error({ error }, "Referrals error");
    res.json({
      referrals: [],
      totalCommission: 0,
      affiliateLink,
      affiliateToken: null,
    });
  }
});

export default router;
