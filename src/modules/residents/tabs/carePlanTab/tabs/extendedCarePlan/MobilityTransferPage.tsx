import { mobilityTransfer } from '@/utils/mock/mobilityTransferData';
import { CareplanCard, MyCareplanWrapper } from '../../components';

export default function MobilityTransferPage() {
  return (
    <MyCareplanWrapper title="Mobility and Transfer Assessment">
      <div className="grid grid-cols-3 gap-4">
        {/* Goal and Choice */}
        <CareplanCard title="Goal and Choice">
          <div className="flex flex-col gap-2">
            <div>
              <h4 className="text-text-secondary text-sm font-medium">
                Reason of Assessment
              </h4>
              <p className="text-sm font-light">
                {mobilityTransfer.reason_for_assessment}
              </p>
            </div>
            <div>
              <h4 className="text-text-secondary text-sm font-medium">
                Medical History
              </h4>
              <p className="text-sm font-light">
                {mobilityTransfer.medical_history}
              </p>
            </div>
            <div>
              <h4 className="text-text-secondary text-sm font-medium">
                Past History
              </h4>
              <p className="text-sm font-light">
                {mobilityTransfer.past_history}
              </p>
            </div>
            <div className="">
              <h4 className="text-sm font-semibold">Short Term Goals</h4>
              <ul className="mt-1 list-inside list-disc space-y-1 text-sm font-light">
                {mobilityTransfer.interventions_and_goals.short_term_goals.map(
                  (goal, i) => (
                    <li key={i}>{goal}</li>
                  )
                )}
              </ul>
            </div>
            <div className="">
              <h4 className="text-sm font-semibold">Long Term Goals</h4>
              <ul className="mt-1 list-inside list-disc space-y-1 text-sm font-light">
                {mobilityTransfer.interventions_and_goals.long_term_goals.map(
                  (goal, i) => (
                    <li key={i}>{goal}</li>
                  )
                )}
              </ul>
            </div>
          </div>
        </CareplanCard>

        {/* Planned Interventions */}
        <CareplanCard title="Planned Interventions">
          <div className="flex flex-col gap-2">
            <div>
              <h4 className="text-sm font-semibold">Planned Interventions</h4>
              <ul className="mt-1 list-inside list-disc space-y-1 text-sm font-light">
                {mobilityTransfer.interventions_and_goals.planned_interventions.map(
                  (intervention, i) => (
                    <li key={i}>{intervention}</li>
                  )
                )}
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold">Referrals Required</h4>
              <p className="mt-1 text-sm font-light">
                {mobilityTransfer.interventions_and_goals.referrals_required}
              </p>
            </div>
            <div className="">
              <h4 className="text-sm font-semibold">Resident Preferences</h4>
              <p className="mt-1 text-sm font-light">
                {mobilityTransfer.interventions_and_goals.resident_preferences}
              </p>
            </div>
          </div>
        </CareplanCard>

        <CareplanCard title="Planned Interventions">
          {/* Assessment and Management */}
          <div className="">
            <h4 className="mb-3 text-sm font-semibold">
              Limb Function Overview:
            </h4>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-300">
                <thead className="">
                  <tr>
                    <th className="px-2 py-1 text-left text-xs font-semibold tracking-wider uppercase">
                      Body Region
                    </th>
                    <th className="px-2 py-1 text-left text-xs font-semibold tracking-wider uppercase">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-300">
                  <tr>
                    <td className="px-2 py-1 text-sm font-light text-gray-900">
                      Right Upper Limb
                    </td>
                    <td className="px-2 py-1 text-sm font-light text-gray-900">
                      {mobilityTransfer.assessment_management.right_upper_limb}
                    </td>
                  </tr>
                  <tr className="">
                    <td className="px-2 py-1 text-sm font-light text-gray-900">
                      Left Upper Limb
                    </td>
                    <td className="px-2 py-1 text-sm font-light text-gray-900">
                      {mobilityTransfer.assessment_management.left_upper_limb}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-2 py-1 text-sm font-light text-gray-900">
                      Right Lower Limb
                    </td>
                    <td className="px-2 py-1 text-sm font-light text-gray-900">
                      {mobilityTransfer.assessment_management.right_lower_limb}
                    </td>
                  </tr>
                  <tr className="">
                    <td className="px-2 py-1 text-sm font-light text-gray-900">
                      Left Lower Limb
                    </td>
                    <td className="px-2 py-1 text-sm font-light text-gray-900">
                      {mobilityTransfer.assessment_management.left_lower_limb}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-2 py-1 text-sm font-light text-gray-900">
                      Hands
                    </td>
                    <td className="px-2 py-1 text-sm font-light text-gray-900">
                      {mobilityTransfer.assessment_management.hands}
                    </td>
                  </tr>
                  <tr className="">
                    <td className="px-2 py-1 text-sm font-light text-gray-900">
                      Head, Neck & Trunk
                    </td>
                    <td className="px-2 py-1 text-sm font-light text-gray-900">
                      {mobilityTransfer.assessment_management.head_neck_trunk}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </CareplanCard>
      </div>
    </MyCareplanWrapper>
  );
}
