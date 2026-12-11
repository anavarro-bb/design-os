import type { ReactNode } from "react";
import { AccountAccess } from "./account-access";
import { AnalyticsTabs } from "./analytics-tabs";
import { BuyInvestment } from "./buy-investment";
import { CardBalance } from "./card-balance";
import { ClaimableBalance } from "./claimable-balance";
import { ConnectBank } from "./connect-bank";
import { ConnectDevice } from "./connect-device";
import { ContributionHistory } from "./contribution-history";
import { CoverArt } from "./cover-art";
import { DistributeTrack } from "./distribute-track";
import { DollarCostAveraging } from "./dollar-cost-averaging";
import { ExploreCatalog } from "./explore-catalog";
import { FaqAccordion } from "./faq-accordion";
import { FrontDoor } from "./front-door";
import { HoldingsSearch } from "./holdings-search";
import { KitchenIsland } from "./kitchen-island";
import { LivingRoom } from "./living-room";
import { NavSpecimen } from "./nav-specimen";
import { NotificationSettings } from "./notification-settings";
import { PaymentsMenu } from "./payments-menu";
import { PayoutPreferences } from "./payout-preferences";
import { PayoutThreshold } from "./payout-threshold";
import { PowerUsage } from "./power-usage";
import { Preferences } from "./preferences";
import { Q2DividendIncome } from "./q2-dividend-income";
import { QuickSearch } from "./quick-search";
import { RecentInvoices } from "./recent-invoices";
import { RecentTransactions } from "./recent-transactions";
import { SavingsDonut } from "./savings-donut";
import { SavingsTargets } from "./savings-targets";
import { ScheduleCalendar } from "./schedule-calendar";
import { SetMilestone } from "./set-milestone";
import { SocialLinks } from "./social-links";
import { StockPerformance } from "./stock-performance";
import { TeamMembers } from "./team-members";
import { TransferFunds } from "./transfer-funds";
import { UpcomingPayments } from "./upcoming-payments";
import { YearlyActivity } from "./yearly-activity";

/** One board column. `content-visibility` and the intrinsic size are the
 *  reference's own declarations, kept for fidelity — but measured here they do
 *  nothing: the preview iframe is sized to its own content, so the frame's
 *  viewport IS the whole 3000px board and no column is ever off-screen. Zero
 *  contentvisibilityautostatechange events at any pan position, every column
 *  reporting its real height rather than the 1200px placeholder, and removing
 *  them moves neither zoom nor pan by more than a frame. */
function Column({ children, wide }: { children: ReactNode; wide?: boolean }) {
  return (
    <div
      className={`flex flex-col gap-4 p-1 [content-visibility:auto] ${
        wide
          ? "col-span-2 [contain-intrinsic-size:760px_1200px]"
          : "[contain-intrinsic-size:380px_1200px]"
      }`}
    >
      {children}
    </div>
  );
}

/**
 * Upstream's create-page demo, measured off the real app rather than inferred
 * from a screenshot: a seven-column grid pinned to 2400px (3000px from md),
 * gap and padding both 16px, `bg-muted` in light and `bg-background` in dark.
 * The fixed width is the point — it overflows the canvas, and that is what
 * gives the board its horizontal pan.
 *
 * The columns are flex stacks of ~317px cards, and the third spans two tracks
 * at 657px, which is why Recent Transactions and the holdings list read wide
 * while everything beside them stays narrow.
 *
 * Shared by Overview and Style, which both draw this same board — Style just
 * does it in the selected style, with every token the system has set.
 */
export function DashboardDemo() {
  return (
    <div className="grid w-[2400px] grid-cols-7 items-start gap-4 bg-muted p-4 md:w-[3000px] dark:bg-background">
      <Column>
        <ContributionHistory />
        <DistributeTrack />
        <ConnectDevice />
        <Q2DividendIncome />
        <DollarCostAveraging />
        <SavingsDonut />
      </Column>

      <Column>
        <PayoutThreshold />
        <ClaimableBalance />
        <Preferences />
        <AnalyticsTabs />
        <KitchenIsland />
        <NotificationSettings />
      </Column>

      <Column wide>
        <RecentTransactions />
        <HoldingsSearch />
        <PaymentsMenu />
        <FaqAccordion />
        <RecentInvoices />
      </Column>

      <Column>
        <SavingsTargets />
        <BuyInvestment />
        <FrontDoor />
        <NavSpecimen />
        <TeamMembers />
      </Column>

      <Column>
        <AccountAccess />
        <CardBalance />
        <YearlyActivity />
        <TransferFunds />
        <CoverArt />
        <QuickSearch />
      </Column>

      <Column>
        <PayoutPreferences />
        <PowerUsage />
        <ConnectBank />
        <UpcomingPayments />
        <LivingRoom />
        <StockPerformance />
        <ExploreCatalog />
        <SetMilestone />
        <SocialLinks />
        <ScheduleCalendar />
      </Column>

    </div>
  );
}
