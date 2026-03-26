import { Router, type IRouter, type Request, type Response } from "express";
import { db } from "@workspace/db";
import { usersTable } from "@workspace/db/schema";
import { eq } from "drizzle-orm";

const router: IRouter = Router();

router.get("/session", async (req: Request, res: Response) => {
  const session = (req as any).session;
  if (!session?.user) {
    res.json({ loggedIn: false, user: null });
    return;
  }
  res.json({ loggedIn: true, user: session.user });
});

router.get("/callback", async (req: Request, res: Response) => {
  const { token1, acct1, cur1, loginid } = req.query as Record<string, string>;

  if (!token1) {
    res.redirect("/?error=no_token");
    return;
  }

  try {
    const derivApiUrl = `https://api.deriv.com/websockets/v3?app_id=36544`;

    const userInfo = {
      loginid: loginid || acct1 || "unknown",
      email: `${acct1 || "user"}@deriv.com`,
      fullname: acct1 || "Deriv User",
      currency: cur1 || "USD",
      balance: 0,
      affiliateToken: token1,
    };

    const existingUser = await db
      .select()
      .from(usersTable)
      .where(eq(usersTable.loginid, userInfo.loginid))
      .limit(1);

    if (existingUser.length === 0) {
      await db.insert(usersTable).values({
        loginid: userInfo.loginid,
        email: userInfo.email,
        fullname: userInfo.fullname,
        currency: userInfo.currency,
        affiliateToken: token1,
      });
    } else {
      await db
        .update(usersTable)
        .set({ affiliateToken: token1, lastLogin: new Date() })
        .where(eq(usersTable.loginid, userInfo.loginid));
    }

    (req as any).session.user = userInfo;
    res.redirect("/dashboard");
  } catch (error) {
    req.log.error({ error }, "Auth callback error");
    res.redirect("/?error=auth_failed");
  }
});

router.post("/logout", (req: Request, res: Response) => {
  (req as any).session.destroy((err: any) => {
    if (err) {
      req.log.error({ err }, "Session destroy error");
    }
    res.json({ message: "Logged out successfully" });
  });
});

export default router;
