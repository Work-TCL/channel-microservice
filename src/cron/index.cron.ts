import cron from "node-cron";
import { getMidnightInstagramData, refreshInstagramToken } from "../controller/creator/instagram/auth.controller";
import { releaseBlockedAmounts } from "../controller/shopify/webhook/shopifyWebhook.controller";
import { updateShopifyPriceEvery2hr } from "../controller/shopify/shopifyNew.controller";

//Run at 1 Am every day
// cron.schedule("0 1 * * *", async() => {
//     await getMidnightYTData();
// }, {
//     scheduled: true,
//     timezone: "Asia/Kolkata" // Indian Standard Time (IST)
// });

//Run at 2 Am every day
cron.schedule("0 2 */4 * *", async () => {
  console.log("Running instagram  data fetch 2 AM IST...");
  await getMidnightInstagramData()
}, {
  scheduled: true,
  timezone: "Asia/Kolkata"
});

//Run at 3 Am every day
cron.schedule("0 3 * * *", () => {
  console.log("🔄 Running Instagram Token Refresh Cron...");
  refreshInstagramToken();
}, {
  scheduled: true,
  timezone: "Asia/Kolkata"
});

// Run at 1 Am every day
cron.schedule("0 1 * * *", async () => {
  await releaseBlockedAmounts();
}, {
  scheduled: true,
  timezone: "Asia/Kolkata" // Indian Standard Time (IST)
});

// Run every 6 hours
cron.schedule("0 */6 * * *", async () => {
  await updateShopifyPriceEvery2hr();
  console.log("Running price update every 2 hours...");
}, {
  scheduled: true,
  timezone: "Asia/Kolkata"
});

// cron.schedule("* * * * *", async () => {
//     console.log("Running task every minute...");
// }, {
//     scheduled: true,
//     timezone: "Asia/Kolkata"
// });

export default cron;