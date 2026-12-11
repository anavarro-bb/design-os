import { Progress, ProgressLabel, ProgressTrack, ProgressIndicator, ProgressValue } from "@/components/ui/progress";

export default function ComingSoonSection4() {
  return (
    <div className="px-6 py-24 text-center">
      <p className="text-primary text-sm font-medium tracking-wide uppercase">In progress</p>
      <h1 className="mx-auto mt-3 max-w-2xl text-4xl font-semibold tracking-tight text-balance">
        Building the chart primitives
      </h1>
      <p className="text-muted-foreground mx-auto mt-4 max-w-md text-pretty">
        We&apos;re deep into reviews. Here&apos;s how far along we are.
      </p>
      <div className="mx-auto mt-10 max-w-sm text-left">
        <Progress value={72}>
          <ProgressLabel>Build progress</ProgressLabel>
          <ProgressValue />
          <ProgressTrack>
            <ProgressIndicator />
          </ProgressTrack>
        </Progress>
      </div>
    </div>
  );
}
