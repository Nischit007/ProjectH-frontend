import { EmptyMessage } from '@/components';
import { CareplanCard, MyCareplanWrapper } from '../../components';
import type { CarePlan, SelfAdministrationForm } from '@/interfaces';

export default function SelfAdministrationPage({
  data,
}: {
  data: CarePlan<SelfAdministrationForm>;
}) {
  const formData = data?.forms?.data;
  const comments = data?.comments;
  const cognitiveAssessmentScore = [
    formData?.understands_purpose,
    formData?.can_open_and_pour,
    formData?.can_read_labels,
    formData?.can_recall_dose,
    formData?.demonstrates_safe_storage,
    formData?.can_identify_expiration_or_missed_dose,
    formData?.knows_when_to_report_side_effects,
    formData?.can_swallow_medication_correctly,
  ]?.filter((e) => e).length;
  const cognitiveAssessmentValue = [
    {
      label:
        'Understands the purpose and potential side effects of their medications',
      value: formData?.understands_purpose,
    },
    {
      label:
        'Can open medication containers and pours the correct dosage independently',
      value: formData?.can_open_and_pour,
    },
    {
      label:
        'Can read medication labels and identifies their name on the bottle or drawer',
      value: formData?.can_read_labels,
    },
    {
      label:
        'Can recall the correct dose and timing, and knows the exact dosage of each medication',
      value: formData?.can_recall_dose,
    },
    {
      label:
        'Demonstrates safe storage practices (e.g., secure, appropriate, and accessible)',
      value: formData?.demonstrates_safe_storage,
    },
    {
      label:
        'Can identify when a medication is expired or a dose has been missed',
      value: formData?.can_identify_expiration_or_missed_dose,
    },
    {
      label:
        'Knows when to report medication-related side effects or adverse reactions',
      value: formData?.knows_when_to_report_side_effects,
    },
    {
      label:
        'Puts medication in mouth correctly and obtains adequate fluid to swallow the medication',
      value: formData?.can_swallow_medication_correctly,
    },
  ];
  const Sections: {
    title: string;
    index: string;
    fields: ({ title: string; render: React.ReactElement } | false)[];
  }[] = [
    {
      title: 'Self-Medication Preference',
      index: 'self-medication_prefrence',
      fields: [
        {
          title: 'Does the resident prefer to self-administer any medications?',
          render: (
            <span>{formData?.prefers_to_self_administer ? 'Yes' : 'No'}</span>
          ),
        },
        formData?.prefers_to_self_administer && {
          title: 'Medications',
          render: (
            <div className="mt-2">
              <table className="min-w-full divide-y divide-gray-300">
                <thead className="">
                  <tr>
                    <th className="px-2 py-1 text-left text-xs font-semibold tracking-wider uppercase">
                      Name
                    </th>
                    <th className="px-2 py-1 text-left text-xs font-semibold tracking-wider uppercase">
                      Dose
                    </th>
                    <th className="px-2 py-1 text-left text-xs font-semibold tracking-wider uppercase">
                      StorageLocation
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-300">
                  {formData?.medications?.map((e, key) => {
                    return (
                      <tr key={key}>
                        <td className="px-2 py-1">{e?.name || 'N/A'}</td>
                        <td className="px-2 py-1">
                          {e?.dose_frequency_route || 'N/A'}
                        </td>
                        <td className="px-2 py-1">
                          {e?.storage_location || 'N/A'}
                        </td>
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
    {
      title: 'Resident Capability Assessment',
      index: 'residentCapabilityAssessment',
      fields: [
        {
          title: 'Assessment Criteria (each = 1 point):',
          render: (
            <div>
              <ul>
                {cognitiveAssessmentValue
                  ?.filter((e) => e?.value)
                  ?.map((e, key) => {
                    return <li key={key}>{e?.label}</li>;
                  })}
              </ul>
              <b>
                Total Score: {cognitiveAssessmentScore} out of{' '}
                {cognitiveAssessmentValue?.length}
              </b>
            </div>
          ),
        },
        {
          title: 'Result',
          render: (
            <span>
              {cognitiveAssessmentScore == cognitiveAssessmentValue?.length
                ? 'Resident is safe for administering the medication independently.'
                : `Resident is at high risk if they prefer to administer the medication by self.`}
            </span>
          ),
        },
      ],
    },
    {
      title: 'Cognitive/Physical Assessment and Support',
      index: 'cognitive/PhysicalAssessmentSupport',
      fields: [
        {
          title: 'Is the resident cognitively able to make informed decisions?',
          render: <span>{formData?.is_cognitively_able ? 'Yes' : 'No'}</span>,
        },
        {
          title:
            'Does the resident have the manual dexterity and vision required to manage medications independently?',
          render: (
            <span>
              {formData?.has_manual_dexterity_and_vision ? 'Yes' : 'No'}
            </span>
          ),
        },
        {
          title:
            'Are there any mobility or coordination issues that may impact safe self-administration?',
          render: <span>{formData?.has_mobility_issues ? 'Yes' : 'No'}</span>,
        },
        {
          title:
            'Are there any relevant diagnoses that may impact the resident’s ability to self-administer medication?',
          render: (
            <span>{formData?.relevant_diagnoses_present ? 'Yes' : 'No'}</span>
          ),
        },
        formData?.relevant_diagnoses_present && {
          title: 'Specified diagnoses',
          render: <span>{formData?.relevant_diagnoses}</span>,
        },
        {
          title:
            'Does the resident require or prefer support for self-medication administration?',
          render: <span>{formData?.requires_support ? 'Yes' : 'No'}</span>,
        },
        formData?.requires_support && {
          title: 'All types of support required or preferred by the resident:',
          render: (
            <ol>
              {formData?.support_required?.map((e, key) => (
                <li key={key}>{e}</li>
              ))}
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
      title="Self-Administration of Medication Assessment"
    >
      {formData ? (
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
