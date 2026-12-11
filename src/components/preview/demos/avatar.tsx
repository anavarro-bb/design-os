import { Check } from "lucide-react";
import {
  Avatar, AvatarBadge, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarImage,
} from "@/components/ui/avatar";
import { VariantGrid, VariantRow } from "../variant-grid";

export default function AvatarDemo() {
  return (
    <VariantGrid>
      <VariantRow title="With image">
        <Avatar>
          <AvatarImage src="https://github.com/shadcn.png" alt="" />
          <AvatarFallback>CN</AvatarFallback>
        </Avatar>
      </VariantRow>
      <VariantRow title="Fallback">
        <Avatar>
          <AvatarFallback>AN</AvatarFallback>
        </Avatar>
      </VariantRow>
      <VariantRow title="Sizes">
        <Avatar size="sm">
          <AvatarFallback>AN</AvatarFallback>
        </Avatar>
        <Avatar size="default">
          <AvatarFallback>AN</AvatarFallback>
        </Avatar>
        <Avatar size="lg">
          <AvatarFallback>AN</AvatarFallback>
        </Avatar>
      </VariantRow>
      <VariantRow title="With badge">
        <Avatar>
          <AvatarFallback>AN</AvatarFallback>
          <AvatarBadge>
            <Check />
          </AvatarBadge>
        </Avatar>
        <Avatar size="lg">
          <AvatarImage src="https://github.com/shadcn.png" alt="" />
          <AvatarFallback>CN</AvatarFallback>
          <AvatarBadge className="bg-green-500" />
        </Avatar>
      </VariantRow>
      <VariantRow title="Group">
        <AvatarGroup>
          <Avatar>
            <AvatarImage src="https://github.com/shadcn.png" alt="" />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarFallback>AN</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarFallback>JD</AvatarFallback>
          </Avatar>
          <AvatarGroupCount>+4</AvatarGroupCount>
        </AvatarGroup>
      </VariantRow>
      <VariantRow title="In context">
        <div className="flex w-full max-w-sm items-center justify-between rounded-lg border p-3">
          <div className="flex items-center gap-2.5">
            <Avatar size="sm">
              <AvatarFallback>AN</AvatarFallback>
              <AvatarBadge className="bg-green-500" />
            </Avatar>
            <div>
              <p className="text-sm font-medium">Jane Doe</p>
              <p className="text-xs text-muted-foreground">Editing &ldquo;Radius&rdquo; tokens</p>
            </div>
          </div>
        </div>
      </VariantRow>
    </VariantGrid>
  );
}
