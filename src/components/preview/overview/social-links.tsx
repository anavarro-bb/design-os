import { AtSign, Globe, Music, Radio } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { Label } from "@/components/ui/label";

const LINKS = [
  { id: "spotify", label: "Spotify Artist URL", value: "spotify.com/artist/3j...2k", icon: Music },
  { id: "instagram", label: "Instagram Handle", value: "@juliandurya_music", icon: AtSign },
  { id: "soundcloud", label: "SoundCloud URL", value: "soundcloud.com/username", icon: Radio },
  { id: "website", label: "Website", value: "https://yoursite.com", icon: Globe },
];

/** Four prefixed fields and a discard/save pair: the settings-form specimen. */
export function SocialLinks() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Social Links</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {LINKS.map(({ id, label, value, icon: Icon }) => (
          <div key={id} className="space-y-2">
            <Label htmlFor={`social-${id}`}>{label}</Label>
            <InputGroup>
              <InputGroupAddon>
                <Icon />
              </InputGroupAddon>
              <InputGroupInput id={`social-${id}`} defaultValue={value} />
            </InputGroup>
          </div>
        ))}
        <div className="flex justify-end gap-2">
          <Button variant="ghost">Discard</Button>
          <Button>Save Changes</Button>
        </div>
      </CardContent>
    </Card>
  );
}
