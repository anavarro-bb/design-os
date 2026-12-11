import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

const NAV = ["Dashboard", "Orders", "Products", "Customers", "Settings"];
const TABS = ["Profile", "Reports", "Analytics", "Notifications", "Help Center"];

export default function AppShell2() {
  return (
    <div className="bg-background">
      <header className="flex h-14 items-center gap-6 border-b px-4">
        <div className="bg-primary text-primary-foreground grid size-6 place-items-center rounded-md text-xs font-semibold">
          A
        </div>
        <nav className="text-muted-foreground ml-auto flex items-center gap-4 text-sm">
          {NAV.map((item) => (
            <span key={item} className={item === "Settings" ? "text-foreground" : ""}>
              {item}
            </span>
          ))}
        </nav>
        <Button size="sm" className="ml-4">Upgrade</Button>
        <Avatar className="size-7">
          <AvatarFallback>AN</AvatarFallback>
        </Avatar>
      </header>

      <div className="border-b px-6">
        <Tabs defaultValue="Profile">
          <TabsList variant="line">
            {TABS.map((t) => (
              <TabsTrigger key={t} value={t}>
                {t}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      <div className="flex items-end justify-between gap-4 px-6 py-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Profile details</h1>
          <p className="text-muted-foreground mt-1 text-sm">
            Manage your profile details such as name, image, description and settings.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">View</Button>
          <Button variant="outline" size="sm">Edit</Button>
          <Button size="sm">Save</Button>
        </div>
      </div>

      <div className="space-y-4 p-6 pt-0">
        {[0, 1].map((i) => (
          <div
            key={i}
            className="text-muted-foreground bg-muted/40 grid h-20 place-items-center rounded-lg border border-dashed text-sm"
          >
            Replace this div with your content
          </div>
        ))}
      </div>
    </div>
  );
}
