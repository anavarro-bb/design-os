import { Button } from "@/components/ui/button";

export default function NotFoundSection1() {
  return (
    <div className="px-6 py-20">
      <div className="mx-auto max-w-md text-center">
        <p className="text-muted-foreground text-sm font-medium">404</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">Page not found</h1>
        <p className="text-muted-foreground mt-2 text-sm">
          The page you&apos;re looking for doesn&apos;t exist or was moved.
        </p>
        <Button className="mt-5">Back to home</Button>
      </div>
    </div>
  );
}
