"use client";

import { IconTrash, IconUserPlus } from "@tabler/icons-react";
import { useState } from "react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DocsPage, DocsSection, SpecCard } from "@/components/editor/docs-section";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import {
  TEAM_NAME_MAX, hasPaidSeat, paidSeatCount, useAccount, type SeatRole,
} from "@/lib/account-store";

const ROLES: { id: SeatRole; label: string }[] = [
  { id: "admin", label: "Admin" },
  { id: "editor", label: "Editor" },
  { id: "viewer", label: "Viewer" },
];

export default function TeamPage() {
  const {
    account, createTeam, renameTeam, discardTeam, addSeat, removeSeat, setSeatRole,
  } = useAccount();
  const [nameDraft, setNameDraft] = useState("");
  const team = account.team;
  const paid = hasPaidSeat(team);

  if (!account.signedIn) {
    return (
      <DocsPage>
        <DocsSection title="Team settings" description="Log in first">
          <p className="text-app-fg-subtle">Log in to see this team.</p>
        </DocsSection>
      </DocsPage>
    );
  }

  return (
    <DocsPage>
      <DocsSection
        title="Team settings"
        description="Who is in this team, what each person can do, and the seats you pay for."
      >
        {!team ? (
          <SpecCard caption="no team yet">
            <div className="flex w-full flex-col gap-3 p-6">
              <Field>
                <FieldLabel htmlFor="team-name">Team name</FieldLabel>
                <Input
                  id="team-name"
                  maxLength={TEAM_NAME_MAX}
                  placeholder="New team"
                  value={nameDraft}
                  onChange={(e) => setNameDraft(e.target.value)}
                />
                <FieldDescription>
                  Team names are capped at {TEAM_NAME_MAX} characters.
                </FieldDescription>
              </Field>
              <Button onClick={() => createTeam(nameDraft)}>Create team</Button>
            </div>
          </SpecCard>
        ) : (
          <div className="grid gap-4">
            <SpecCard caption="team name">
              <div className="flex w-full items-center gap-2 p-6">
                <Input
                  aria-label="Team name"
                  maxLength={TEAM_NAME_MAX}
                  value={team.name}
                  onChange={(e) => renameTeam(e.target.value)}
                />
                <Button variant="outline" onClick={discardTeam}>
                  New team
                </Button>
              </div>
            </SpecCard>

            {!paid && (
              <Alert variant="destructive">
                <AlertTitle>Team plan not paid</AlertTitle>
                <AlertDescription>
                  {account.plan === "lifetime"
                    ? "A team needs at least one paid seat. Yours is free with Lifetime."
                    : "A team needs at least one paid seat, and your own seat is one of them."}{" "}
                  Editing is paused. Ask the team&apos;s owner to renew the Team plan.
                </AlertDescription>
              </Alert>
            )}

            <SpecCard caption={`seats · ${team.seats.length}`}>
              <div className="flex w-full flex-col gap-2 p-6">
                <div className="flex items-center justify-between">
                  <span className="text-app-fg-muted">Paid seats</span>
                  <Badge variant={paid ? "secondary" : "destructive"}>
                    {paidSeatCount(team)} / {team.seats.length}
                    {!paid && " · Editing paused"}
                  </Badge>
                </div>

                <ul className="divide-y divide-app-line overflow-hidden rounded-[var(--app-radius-lg)] border border-app-line bg-app-surface">
                  {team.seats.map((seat) => (
                    <li key={seat.id} className="flex items-center gap-3 px-4 py-2">
                      <span className="flex-1 truncate text-app-fg">{seat.name}</span>
                      {seat.role === "owner" ? (
                        <span className="text-app-fg-subtle">Owner</span>
                      ) : (
                        <NativeSelect
                          aria-label={`${seat.name}'s role`}
                          size="sm"
                          value={seat.role}
                          onChange={(e) => setSeatRole(seat.id, e.target.value as SeatRole)}
                        >
                          {ROLES.map((role) => (
                            <NativeSelectOption key={role.id} value={role.id}>
                              {role.label}
                            </NativeSelectOption>
                          ))}
                        </NativeSelect>
                      )}
                      <span className="w-28 text-right text-app-fg-subtle">
                        {seat.role === "owner" && account.plan === "lifetime"
                          ? "Your seat, Lifetime"
                          : seat.paid
                            ? "Paid seat"
                            : "Free seat"}
                      </span>
                      {seat.role !== "owner" && (
                        <button
                          type="button"
                          aria-label="Remove a seat"
                          title="Remove a seat"
                          onClick={() => removeSeat(seat.id)}
                          className="grid size-7 place-items-center rounded-[var(--app-radius-md)] text-app-fg-subtle hover:bg-app-surface-hover hover:text-destructive"
                        >
                          <IconTrash size={14} stroke={1.75} />
                        </button>
                      )}
                    </li>
                  ))}
                </ul>

                <Button variant="outline" onClick={() => addSeat("editor")}>
                  <IconUserPlus size={16} stroke={1.75} />
                  Add a seat
                </Button>
                <p className="text-app-fg-subtle">
                  Editors and admins publish. Every paid seat includes the shadcn/ui kit for Figma.
                </p>
              </div>
            </SpecCard>
          </div>
        )}
      </DocsSection>
    </DocsPage>
  );
}
