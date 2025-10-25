import type { BehaviourSupportPlanForm, CarePlan } from '@/interfaces';
import { dateFormatter } from '@/utils';
import { EmptyMessage } from '@/components';

import { CareplanCard, MyCareplanWrapper } from '../../components';

export default function BehaviourSupportPlan({
  data,
}: {
  data: CarePlan<BehaviourSupportPlanForm>;
}) {
  const formData = data?.forms?.data;
  const comments = data?.comments;
  const Sections: {
    title: string;
    index: string;
    fields: ({ title: string; render: React.ReactElement } | false)[];
  }[] = [
    {
      title: 'Information about the Person',
      index: 'informationAboutPerson',
      fields: [
        {
          title: 'Details',
          render: <div>{formData?.person_description}</div>,
        },
      ],
    },
    {
      title: 'Information about the Behaviour',
      index: 'informationAboutBehaviour',
      fields: [
        {
          title: 'Behaviour Description:',
          render: <div>{formData?.behaviour_info?.description}</div>,
        },
        {
          title: 'Date of Behaviour',
          render: (
            <div>
              {formData?.behaviour_info?.occurance?.date
                ? dateFormatter(formData?.behaviour_info?.occurance?.date, {
                    showTime: true,
                  })
                : 'N/A'}
            </div>
          ),
        },
        {
          title: 'Duration',
          render: (
            <div>{formData?.behaviour_info?.occurance?.duration || 'N/A'}</div>
          ),
        },
        {
          title: 'Adverse Consequences',
          render: (
            <ol>
              {formData?.behaviour_info?.occurance?.adverse_consequences?.map(
                (e, key) => (
                  <li key={key}>{e}</li>
                )
              )}
            </ol>
          ),
        },
        {
          title: 'Related Incidents',
          render: (
            <ol>
              {formData?.behaviour_info?.occurance?.related_incidents?.map(
                (e, key) => (
                  <li key={key}>{e}</li>
                )
              )}
            </ol>
          ),
        },
        {
          title: 'Warning Signs Triggers',
          render: (
            <ol>
              {formData?.behaviour_info?.occurance?.warning_signs_triggers?.map(
                (e, key) => (
                  <li key={key}>{e}</li>
                )
              )}
            </ol>
          ),
        },
      ],
    },
    {
      title: 'Information about Care Strategies to Address Changed Behaviour',
      index: 'informationAboutCareStrategies',
      fields: [
        {
          title: 'Best Practice Strategies',
          render: (
            <ol>
              {formData?.care_strategies?.best_practice_strategies?.map(
                (e, key) => (
                  <li key={key}>{e}</li>
                )
              )}
            </ol>
          ),
        },
        {
          title: 'Effectiveness of strategies',
          render: (
            <ol>
              {formData?.care_strategies?.effectiveness_of_strategies?.map(
                (e, key) => (
                  <li key={key}>{e}</li>
                )
              )}
            </ol>
          ),
        },
        {
          title: 'Record of monitoring',
          render: (
            <ol>
              {formData?.care_strategies?.record_of_monitoring?.map(
                (e, key) => (
                  <li key={key}>{e}</li>
                )
              )}
            </ol>
          ),
        },
        {
          title: 'Other strategies used',
          render: (
            <ol>
              {formData?.care_strategies?.other_strategies_used?.map(
                (e, key) => (
                  <li key={key}>{e}</li>
                )
              )}
            </ol>
          ),
        },
        {
          title: 'Other strategies considered',
          render: (
            <ol>
              {formData?.care_strategies?.other_strategies_considered?.map(
                (e, key) => (
                  <li key={key}>{e}</li>
                )
              )}
            </ol>
          ),
        },
      ],
    },
    {
      title: 'Information about the Restrictive Practice',
      index: 'informationAboutRestrictivePractice',
      fields: [
        {
          title: 'How will the restrictive practice be used?',
          render: <div>{formData?.restrictive_practice_info?.how_used}</div>,
        },
        {
          title: 'When did the restrictive practice begin to be used?',
          render: (
            <div>
              {dateFormatter(formData?.restrictive_practice_info?.start_date)}
            </div>
          ),
        },
        {
          title:
            'For how long is the restrictive practice used on each occasion?',
          render: (
            <div>
              {formData?.restrictive_practice_info?.start_date_description}
            </div>
          ),
        },
        {
          title: 'How frequently is the restrictive practice used?',
          render: <div>{formData?.restrictive_practice_info?.duration}</div>,
        },
        {
          title:
            'What is the intended outcome of the use of the restrictive practices?',
          render: (
            <ol>
              {formData?.restrictive_practice_info?.intended_outcome?.map(
                (e, key) => (
                  <li key={key}>{e}</li>
                )
              )}
            </ol>
          ),
        },
        {
          title:
            'Is the intended outcome being achieved through the use of the restrictive practice?',
          render: (
            <ol>
              {formData?.restrictive_practice_info?.is_outcome_achieved?.map(
                (e, key) => (
                  <li key={key}>{e}</li>
                )
              )}
            </ol>
          ),
        },
        {
          title:
            'Are there any new care needs that arise out of the use of the restrictive practice?',
          render: (
            <ol>
              {formData?.restrictive_practice_info?.new_care_needs?.map(
                (e, key) => (
                  <li key={key}>{e}</li>
                )
              )}
            </ol>
          ),
        },
        {
          title:
            'How will ongoing use of the restrictive practice be monitored?',
          render: (
            <ol>
              {formData?.restrictive_practice_info?.monitoring_method?.map(
                (e, key) => (
                  <li key={key}>{e}</li>
                )
              )}
            </ol>
          ),
        },
        {
          title:
            'How will ongoing use of the restrictive practice be escalated?',
          render: (
            <ol>
              {formData?.restrictive_practice_info?.escalation_method?.map(
                (e, key) => (
                  <li key={key}>{e}</li>
                )
              )}
            </ol>
          ),
        },

        formData?.restrictive_practice_info?.ongoing_need && {
          title:
            'Explain why there is an ongoing need for the restrictive practice.',
          render: (
            <ol>
              {formData?.restrictive_practice_info?.on_going_need_description?.map(
                (e, key) => (
                  <li key={key}>{e}</li>
                )
              )}
            </ol>
          ),
        },
        {
          title:
            'If Chemical Restraint Is Being Used, Can the Restraining Medication Be Reduced or Stopped?',
          render: (
            <span>
              {formData?.restrictive_practice_info
                ?.can_medication_be_reduced_or_stopped
                ? 'Yes'
                : 'No'}
            </span>
          ),
        },
        formData?.restrictive_practice_info
          ?.can_medication_be_reduced_or_stopped && {
          title: 'Why the Medication Can Be Reduced or Stopped?',
          render: (
            <ol>
              {formData?.restrictive_practice_info?.can_medication_be_reduced_or_stopped_description?.map(
                (e, key) => (
                  <li key={key}>{e}</li>
                )
              )}
            </ol>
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
      {formData ? (
        <div className="grid grid-cols-2 gap-4">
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
