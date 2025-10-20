import type { CarePlan, MobilityTransferAssessmentForm } from '@/interfaces';
import { CareplanCard, MyCareplanWrapper } from '../../components';
import { EmptyMessage } from '@/components';

export default function MobilityTransferPage({
  data,
}: {
  data: CarePlan<MobilityTransferAssessmentForm>;
}) {
  const mobilityTransfer = data?.forms?.data;
  const comments = data?.comments;
  const Sections: {
    title: string;
    index: string;
    fields: ({ title: string; render: React.ReactElement } | false)[];
  }[] = [
    {
      title: 'Goals and Choices',
      index: 'goal_choice',
      fields: [
        {
          title: 'Resident Preferences',
          render: (
            <div>
              {mobilityTransfer?.interventions_and_goals?.resident_preferences}
            </div>
          ),
        },
        {
          title: 'Associated Risk',
          render: (
            <div>
              {mobilityTransfer?.interventions_and_goals?.associated_risks}
            </div>
          ),
        },
        {
          title: 'Risk Mitigation Strategies',
          render: (
            <div>
              {
                mobilityTransfer?.interventions_and_goals
                  ?.risk_mitigation_strategies
              }
            </div>
          ),
        },
        {
          title: 'Short Term Goals',
          render: (
            <div>
              <ul>
                {mobilityTransfer?.interventions_and_goals?.short_term_goals?.map(
                  (goal, i) => (
                    <li key={i}>{goal}</li>
                  )
                )}
              </ul>
            </div>
          ),
        },
        {
          title: 'Long Term Goals',
          render: (
            <div>
              <ul>
                {mobilityTransfer?.interventions_and_goals?.long_term_goals?.map(
                  (goal, i) => (
                    <li key={i}>{goal}</li>
                  )
                )}
              </ul>
            </div>
          ),
        },
      ],
    },
    {
      title: 'Planned Interventions',
      index: 'planned_interventions',
      fields: [
        {
          title: 'Planned Interventions',
          render: (
            <div>
              <ul>
                {mobilityTransfer?.interventions_and_goals.planned_interventions.map(
                  (intervention, i) => (
                    <li key={i}>{intervention}</li>
                  )
                )}
              </ul>
            </div>
          ),
        },
        {
          title: 'Referrals Required',
          render: (
            <div>
              <ul>
                {mobilityTransfer?.interventions_and_goals?.referrals_required
                  ? 'Yes'
                  : 'No'}
              </ul>
            </div>
          ),
        },
        mobilityTransfer?.interventions_and_goals?.referrals_required && {
          title: 'Mobility-Related Professionals',
          render: (
            <div>
              {mobilityTransfer?.interventions_and_goals
                ?.referral_professionals || 'N/A'}
            </div>
          ),
        },
      ],
    },
    {
      title: 'Assessment & Management',
      index: 'assessment_management',
      fields: [
        {
          title: 'Limb Function Overview:',
          render: (
            <div className="mt-2">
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
                  {[
                    {
                      label: 'Right Upper Limb',
                      value:
                        mobilityTransfer?.assessment_management
                          ?.right_upper_limb,
                    },
                    {
                      label: 'Left Upper Limb',
                      value:
                        mobilityTransfer?.assessment_management
                          ?.left_upper_limb,
                    },
                    {
                      label: 'Right Lower Limb',
                      value:
                        mobilityTransfer?.assessment_management
                          ?.right_lower_limb,
                    },
                    {
                      label: 'Right Upper Limb',
                      value:
                        mobilityTransfer?.assessment_management
                          ?.right_upper_limb,
                    },
                    {
                      label: 'Hand',
                      value: mobilityTransfer?.assessment_management?.hands,
                    },
                    {
                      label: 'Hand Neck Trunk',
                      value:
                        mobilityTransfer?.assessment_management
                          ?.head_neck_trunk,
                    },
                  ]?.map(({ label, value }, key) => {
                    return (
                      <tr key={key}>
                        <td className="px-2 py-1">{label}</td>
                        <td className="px-2 py-1">{value || 'N/A'}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ),
        },
        {
          title: 'Mobility:',
          render: (
            <div className="mt-2">
              <table className="min-w-full divide-y divide-gray-300">
                <thead className="">
                  <tr>
                    <th className="px-2 py-1 text-left text-xs font-semibold tracking-wider uppercase">
                      Position
                    </th>
                    <th className="px-2 py-1 text-left text-xs font-semibold tracking-wider uppercase">
                      Status
                    </th>
                    <th className="px-2 py-1 text-left text-xs font-semibold tracking-wider uppercase">
                      Equipment (if required)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-300">
                  {[
                    {
                      label: 'Bed Mobility',
                      status: mobilityTransfer?.mobility?.bed_mobility?.status,
                      equipment:
                        mobilityTransfer?.mobility?.bed_mobility
                          ?.equipment_required,
                    },
                    {
                      label: 'Lie To Sit',
                      status: mobilityTransfer?.mobility?.lie_to_sit?.status,
                      equipment:
                        mobilityTransfer?.mobility?.lie_to_sit
                          ?.equipment_required,
                    },
                    {
                      label: 'Sit To Stand',
                      status: mobilityTransfer?.mobility?.sit_to_stand?.status,
                      equipment:
                        mobilityTransfer?.mobility?.sit_to_stand
                          ?.equipment_required,
                    },
                    {
                      label: 'Chair To Chair',
                      status:
                        mobilityTransfer?.mobility?.chair_to_chair?.status,
                      equipment:
                        mobilityTransfer?.mobility?.chair_to_chair
                          ?.equipment_required,
                    },
                  ]?.map(({ label, status, equipment }, key) => {
                    return (
                      <tr key={key}>
                        <td className="px-2 py-1">{label}</td>
                        <td className="px-2 py-1">{status || 'N/A'}</td>
                        <td className="px-2 py-1">{equipment || 'N/A'}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ),
        },
        {
          title: 'Balance & Posture:',
          render: (
            <div className="mt-2">
              <table className="min-w-full divide-y divide-gray-300">
                <thead className="">
                  <tr>
                    <th className="px-2 py-1 text-left text-xs font-semibold tracking-wider uppercase">
                      Balance
                    </th>
                    <th className="px-2 py-1 text-left text-xs font-semibold tracking-wider uppercase">
                      Status
                    </th>
                    <th className="px-2 py-1 text-left text-xs font-semibold tracking-wider uppercase">
                      Equipment (if required)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-300">
                  {[
                    {
                      label: 'Sitting Balance',
                      status:
                        mobilityTransfer?.balance_and_posture?.sitting_balance
                          ?.status,
                      equipment:
                        mobilityTransfer?.balance_and_posture?.sitting_balance
                          ?.equipment_required,
                    },
                    {
                      label: 'Standing Balance',
                      status:
                        mobilityTransfer?.balance_and_posture?.sitting_balance
                          ?.status,
                      equipment:
                        mobilityTransfer?.balance_and_posture?.standing_balance
                          ?.equipment_required,
                    },
                  ]?.map(({ label, status, equipment }, key) => {
                    return (
                      <tr key={key}>
                        <td className="px-2 py-1">{label}</td>
                        <td className="px-2 py-1">{status || 'N/A'}</td>
                        <td className="px-2 py-1">{equipment || 'N/A'}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ),
        },
      ],
    },
  ];
  return (
    <MyCareplanWrapper
      lastUpdate={{
        date: data?.forms?.last_update,
        user: data?.forms?.conducted_by,
      }}
      title="Mobility and Transfer Assessment"
    >
      {mobilityTransfer ? (
        <div className="grid grid-cols-3 gap-4">
          {Sections.map((value, key) => {
            const thisSectionComments = comments?.filter(
              (e) => e?.type == value?.index
            );
            return (
              <div key={key}>
                <CareplanCard
                  carePlan={data}
                  comments={thisSectionComments}
                  index={value?.index}
                  title={value.title}
                >
                  <div className="flex flex-col gap-2">
                    {value?.fields?.map((field, key) => {
                      if (!field) return;
                      return (
                        <div key={key}>
                          <h4 className="text-text-primary text-sm font-medium">
                            {field?.title}
                          </h4>
                          <div className="text-sm font-light">
                            {field?.render}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CareplanCard>
              </div>
            );
          })}
        </div>
      ) : (
        <EmptyMessage />
      )}
    </MyCareplanWrapper>
  );
}
