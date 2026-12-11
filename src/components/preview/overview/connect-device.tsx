import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";

/** A QR specimen drawn from a fixed bit pattern, so it renders deterministically. */
const PATTERN = [
  "1111111010101111111", "1000001011001000001", "1011101001101011101",
  "1011101110101011101", "1011101010101011101", "1000001011101000001",
  "1111111010101111111", "0000000110100000000", "1101101011011010110",
  "0100011101001110100", "1110110010110011101", "0001001101001100010",
  "1111111011101110111", "0000001001011010010", "1111111010110111011",
  "1000001101001010110", "1011101011101110101", "1011101001010010011",
  "1111111011101101110",
];

export function ConnectDevice() {
  return (
    <Card>
      <CardContent className="flex flex-col items-center gap-4 pt-6">
        <div className="bg-card grid grid-cols-[repeat(19,minmax(0,1fr))] gap-px rounded-lg border p-3">
          {PATTERN.flatMap((row, y) =>
            row.split("").map((bit, x) => (
              <span
                key={`${x}-${y}`}
                className={bit === "1" ? "bg-foreground size-1.5" : "size-1.5"}
              />
            )),
          )}
        </div>
        <div className="text-center">
          <p className="font-medium">Scan to connect your mobile device</p>
          <p className="text-muted-foreground mt-1 text-sm">
            Open the Ledger mobile app and scan this code to link your device.
          </p>
        </div>
      </CardContent>
      <CardFooter>
        <Button variant="outline" className="w-full">
          Got it
        </Button>
      </CardFooter>
    </Card>
  );
}
