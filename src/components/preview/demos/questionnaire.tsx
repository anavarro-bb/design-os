"use client";

import {
  Questionnaire, QuestionnaireActions, QuestionnaireChoice, QuestionnaireChoiceDescription,
  QuestionnaireChoices, QuestionnaireDescription, QuestionnaireError, QuestionnaireInput,
  QuestionnaireItem, QuestionnaireNext, QuestionnairePrevious, QuestionnaireProgress,
  QuestionnaireSubmit, QuestionnaireTitle,
} from "@/components/ui/questionnaire";
import { VariantGrid, VariantRow } from "../variant-grid";

export default function QuestionnaireDemo() {
  return (
    <VariantGrid>
      <VariantRow title="Two steps">
        <Questionnaire className="max-w-md">
          <QuestionnaireProgress />
          <QuestionnaireItem name="style">
            <QuestionnaireTitle>Which style do you start from?</QuestionnaireTitle>
            <QuestionnaireDescription>You can change this later.</QuestionnaireDescription>
            <QuestionnaireChoices>
              <QuestionnaireChoice value="nova">Nova</QuestionnaireChoice>
              <QuestionnaireChoice value="classic">Classic</QuestionnaireChoice>
            </QuestionnaireChoices>
          </QuestionnaireItem>
          <QuestionnaireItem name="base">
            <QuestionnaireTitle>Pick a base colour</QuestionnaireTitle>
            <QuestionnaireChoices>
              <QuestionnaireChoice value="neutral">Neutral</QuestionnaireChoice>
              <QuestionnaireChoice value="stone">Stone</QuestionnaireChoice>
            </QuestionnaireChoices>
          </QuestionnaireItem>
          <QuestionnaireActions>
            <QuestionnairePrevious />
            <QuestionnaireNext />
          </QuestionnaireActions>
        </Questionnaire>
      </VariantRow>
      <VariantRow title="With descriptions">
        <Questionnaire className="max-w-md">
          <QuestionnaireItem name="plan">
            <QuestionnaireTitle>Choose a plan</QuestionnaireTitle>
            <QuestionnaireChoices>
              <QuestionnaireChoice value="team">
                Team
                <QuestionnaireChoiceDescription>Up to 10 editors</QuestionnaireChoiceDescription>
              </QuestionnaireChoice>
              <QuestionnaireChoice value="pro">
                Pro
                <QuestionnaireChoiceDescription>
                  Unlimited editors, ProBlocks included
                </QuestionnaireChoiceDescription>
              </QuestionnaireChoice>
            </QuestionnaireChoices>
          </QuestionnaireItem>
          <QuestionnaireActions>
            <QuestionnairePrevious />
            <QuestionnaireSubmit />
          </QuestionnaireActions>
        </Questionnaire>
      </VariantRow>
      <VariantRow title="Free text input">
        <Questionnaire className="max-w-md">
          <QuestionnaireItem name="registry-name">
            <QuestionnaireTitle>Name this registry</QuestionnaireTitle>
            <QuestionnaireInput placeholder="acme.json" required />
            <QuestionnaireError />
          </QuestionnaireItem>
          <QuestionnaireActions>
            <QuestionnairePrevious />
            <QuestionnaireSubmit />
          </QuestionnaireActions>
        </Questionnaire>
      </VariantRow>
    </VariantGrid>
  );
}
