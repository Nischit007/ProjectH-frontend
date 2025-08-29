import MyCareplanWrapper from '@/components/ui/MyCarepanWrapper';
import { selfAdministrationForm } from '@/utils/mock/selfAdministrationFormData';

export default function SelfAdministrationPage() {
  return (
    <div className="">
      <MyCareplanWrapper title="Self-Administration of Medication Assessment">
        <div className="grid grid-cols-3 gap-4">
          {/*  Self-Medication Prefrence */}
          <div className="overflow-hidden border border-[#3454d1] bg-gray-100">
            <div className="bg-[#3454d1] p-3">
              <h3 className="text-lg font-semibold text-white">
                Self-Medication Prefrence
              </h3>
            </div>
            <div className="space-y-4 p-4">
              <div>
                <h4 className="text-text-secondary text-sm font-medium">
                  Prefers to Self-Administer
                </h4>
                <p className="text-sm font-light">
                  {selfAdministrationForm.prefers_to_self_administer
                    ? 'Yes'
                    : 'No'}
                </p>
              </div>

              <div>
                <h4 className="text-sm font-semibold">Capability Assessment</h4>
                <ul className="mt-1 list-inside list-disc space-y-1 text-sm font-light">
                  <li>
                    Understands purpose:{' '}
                    {selfAdministrationForm.understands_purpose ? 'Yes' : 'No'}
                  </li>
                  <li>
                    Can open and pour:{' '}
                    {selfAdministrationForm.can_open_and_pour ? 'Yes' : 'No'}
                  </li>
                  <li>
                    Can read labels:{' '}
                    {selfAdministrationForm.can_read_labels ? 'Yes' : 'No'}
                  </li>
                  <li>
                    Can recall dose:{' '}
                    {selfAdministrationForm.can_recall_dose ? 'Yes' : 'No'}
                  </li>
                  <li>
                    Demonstrates safe storage:{' '}
                    {selfAdministrationForm.demonstrates_safe_storage
                      ? 'Yes'
                      : 'No'}
                  </li>
                  <li>
                    Can identify expiration/missed dose:{' '}
                    {selfAdministrationForm.can_identify_expiration_or_missed_dose
                      ? 'Yes'
                      : 'No'}
                  </li>
                  <li>
                    Knows when to report side effects:{' '}
                    {selfAdministrationForm.knows_when_to_report_side_effects
                      ? 'Yes'
                      : 'No'}
                  </li>
                  <li>
                    Can swallow medication correctly:{' '}
                    {selfAdministrationForm.can_swallow_medication_correctly
                      ? 'Yes'
                      : 'No'}
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Resident Capability Assessment */}
          <div className="h-auto overflow-hidden border border-[#3454d1] bg-gray-100 shadow-md">
            <div className="bg-[#3454d1] p-3">
              <h3 className="text-lg font-semibold text-white">
                Resident Capability Assessment
              </h3>
            </div>
            <div className="space-y-4 p-4">
              <div>
                <h4 className="text-sm font-semibold">
                  Cognitive/Physical Assessment
                </h4>
                <ul className="mt-1 list-inside list-disc space-y-1 text-sm font-light">
                  <li>
                    Cognitively able:{' '}
                    {selfAdministrationForm.is_cognitively_able ? 'Yes' : 'No'}
                  </li>
                  <li>
                    Has manual dexterity and vision:{' '}
                    {selfAdministrationForm.has_manual_dexterity_and_vision
                      ? 'Yes'
                      : 'No'}
                  </li>
                  <li>
                    Has mobility issues:{' '}
                    {selfAdministrationForm.has_mobility_issues ? 'Yes' : 'No'}
                  </li>
                  <li>
                    Relevant diagnoses present:{' '}
                    {selfAdministrationForm.relevant_diagnoses_present
                      ? 'Yes'
                      : 'No'}
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-sm font-semibold">Relevant Diagnoses</h4>
                <p className="mt-1 text-sm font-light">
                  {selfAdministrationForm.relevant_diagnoses}
                </p>
              </div>

              <div>
                <h4 className="text-sm font-semibold">
                  Environmental and Safety Checks
                </h4>
                <ul className="mt-1 list-inside list-disc space-y-1 text-sm font-light">
                  <li>
                    Environment checked:{' '}
                    {selfAdministrationForm.has_environment_checked
                      ? 'Yes'
                      : 'No'}
                  </li>
                  <li>
                    Meds stored safely:{' '}
                    {selfAdministrationForm.meds_stored_safely ? 'Yes' : 'No'}
                  </li>
                  <li>
                    No risk to others:{' '}
                    {selfAdministrationForm.no_risk_to_others ? 'Yes' : 'No'}
                  </li>
                  <li>
                    Compliant with policy:{' '}
                    {selfAdministrationForm.is_compliant_with_policy
                      ? 'Yes'
                      : 'No'}
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-sm font-semibold">Comments</h4>
                <p className="mt-1 text-sm font-light">
                  {selfAdministrationForm.comments}
                </p>
              </div>
            </div>
          </div>

          {/*  Physical Assessment and Support */}
          <div className="h-auto overflow-hidden border border-[#3454d1] bg-gray-100">
            <div className="bg-[#3454d1] p-3">
              <h3 className="text-lg font-semibold text-white">
                Physical Assessment and Support
              </h3>
            </div>
            <div className="space-y-4 p-4">
              <div>
                <h4 className="text-sm font-semibold">Resident Consent</h4>
                <p className="mt-1 text-sm font-light">
                  Provided:{' '}
                  {selfAdministrationForm.resident_consent.provided
                    ? 'Yes'
                    : 'No'}
                </p>
                <p className="text-sm font-light">
                  How obtained:{' '}
                  {selfAdministrationForm.resident_consent.how_obtained}
                </p>
              </div>

              <div>
                <h4 className="text-sm font-semibold">
                  Understanding and Education
                </h4>
                <p className="mt-1 text-sm font-light">
                  Understands risks and responsibilities:{' '}
                  {selfAdministrationForm.understand_risks_and_responsibilities
                    ? 'Yes'
                    : 'No'}
                </p>
                <p className="text-sm font-light">
                  Further education required:{' '}
                  {selfAdministrationForm.further_education_required}
                </p>
              </div>

              <div>
                <h4 className="text-sm font-semibold">Clinical Review</h4>
                <p className="mt-1 text-sm font-light">
                  Assessment reviewed in full:{' '}
                  {selfAdministrationForm.assessment_reviewed_in_full
                    ? 'Yes'
                    : 'No'}
                </p>
                <p className="text-sm font-light">
                  Final decision: {selfAdministrationForm.final_decision}
                </p>
                <p className="text-sm font-light">
                  Justification: {selfAdministrationForm.justification}
                </p>
                <p className="text-sm font-light">
                  Reviewer: {selfAdministrationForm.reviewer_name} (
                  {selfAdministrationForm.reviewer_role})
                </p>
              </div>
            </div>
          </div>
        </div>
      </MyCareplanWrapper>
    </div>
  );
}
