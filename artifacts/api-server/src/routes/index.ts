import { Router, type IRouter } from "express";
import healthRouter from "./health";
import authRouter from "./auth";
import botsRouter from "./bots";
import tradingRouter from "./trading";
import dashboardRouter from "./dashboard";
import affiliateRouter from "./affiliate";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/auth", authRouter);
router.use("/bots", botsRouter);
router.use("/trading", tradingRouter);
router.use("/dashboard", dashboardRouter);
router.use("/affiliate", affiliateRouter);

export default router;
