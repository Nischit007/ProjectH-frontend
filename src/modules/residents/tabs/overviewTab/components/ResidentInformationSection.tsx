import { useState } from 'react';
import {
  AppIcon,
  type AdmissionIntakeForm,
  type CarePlan,
  type IResident,
} from '@/interfaces';
import { dateFormatter, getIconsHandler } from '@/utils';

export default function ResdientInformationSection({
  admissionForm,
  residentDetails,
}: {
  residentDetails: IResident;
  admissionForm: CarePlan<AdmissionIntakeForm>;
}) {
  const admissionDetails = admissionForm?.forms?.data;
  const [openResidentCard, setResidentCard] = useState('');
  const [openMedicalCard, setMedicalCard] = useState('');

  const ResidentDetails = {
    'Personal Details': {
      Gender: residentDetails?.gender,
      'Martial Status': residentDetails?.marital_status,
      Phone: residentDetails?.contact,
      Email: residentDetails?.email,
      Address: residentDetails?.address,
    },
    Identification: {
      'Medicare Number': admissionDetails?.medicare_number,
      'Medicare IRM': admissionDetails?.medicare_irn,
      'Medicare Expiry Date': admissionDetails?.medicare_expiry_date
        ? dateFormatter(admissionDetails?.medicare_expiry_date)
        : '',
      'DVA Number': admissionDetails?.dva_number,
      'Passport / ID Number': admissionDetails?.passport_number,
      Nationality: admissionDetails?.nationality,
      Ethnicity: admissionDetails?.ethnicity,
      'Aboriginal and/or Torres Strait Islander Status':
        admissionDetails?.aboriginal_torres_strait_islander,
    },
    'Primary Contact': {
      Name: admissionDetails?.primary_contact_information?.full_name,
      Relationship: admissionDetails?.primary_contact_information?.relationship,
      Phone: admissionDetails?.primary_contact_information?.phone,
      Address: admissionDetails?.primary_contact_information?.address,
      'Preferred Contact Method':
        admissionDetails?.primary_contact_information?.preferred_contact_method,
    },
    'Secondary Contact': {
      Name: admissionDetails?.secondary_contact_information?.full_name,
      Relationship:
        admissionDetails?.secondary_contact_information?.relationship,
      Phone: admissionDetails?.secondary_contact_information?.phone,
      Address: admissionDetails?.secondary_contact_information?.address,
      'Preferred Contact Method':
        admissionDetails?.secondary_contact_information
          ?.preferred_contact_method,
    },
    ...(admissionDetails?.power_of_attorney?.has_power_of_attorney
      ? {
          'Power of Atttorney (POA)': {
            Type: admissionDetails?.power_of_attorney
              ?.type_of_power_of_attorney,
            Name: admissionDetails?.power_of_attorney?.name,
            Relationship: admissionDetails?.power_of_attorney?.relationship,
            Phone: admissionDetails?.power_of_attorney?.phone,
            Email: admissionDetails?.power_of_attorney?.email,
            Address: admissionDetails?.power_of_attorney?.address,
            'Address Notes': admissionDetails?.power_of_attorney?.notes,
          },
        }
      : {}),
    'General Practitioner': {
      Name: admissionDetails?.general_practitioner?.full_name,
      'Clinic Name': admissionDetails?.general_practitioner?.clinic_name,
      Phone: admissionDetails?.general_practitioner?.phone,
      Email: admissionDetails?.general_practitioner?.email,
      Fax: admissionDetails?.general_practitioner?.fax_number,
      Address: admissionDetails?.general_practitioner?.address,
    },
    Insurance: {
      'Has Private Health Insurance?': admissionDetails?.insurance_details
        ?.has_private_health_insurance
        ? 'Yes'
        : 'No',
      ...(admissionDetails?.insurance_details?.has_private_health_insurance
        ? {
            'Health Fund Name':
              admissionDetails?.insurance_details?.health_fund_name,
            'Membership Number':
              admissionDetails?.insurance_details?.membership_number,
            'Other Insurance Type':
              admissionDetails?.insurance_details?.other_insurance_type,
            'Policy Start Date': dateFormatter(
              admissionDetails?.insurance_details?.policy_start_date
            ),
            'Policy Expiry Date': dateFormatter(
              admissionDetails?.insurance_details?.policy_expiry_date
            ),
            'Health Fund Contact Number':
              admissionDetails?.insurance_details?.health_fund_contact_number,
            'Additional Notes': admissionDetails?.insurance_details?.notes,
          }
        : {}),
    },
  };

  const MedicalHistory = {
    'Current Diagnoses': [],
    'Past Medical History': [],
    'Surgical History': [],
    'Vaccination History': [],
  };
  return (
    <div className="hide-scrollbar flex h-full flex-col gap-4 overflow-scroll rounded-md bg-white p-2">
      {/* Resident Information */}
      <div className="border-layout-border rounded-md border">
        <div className="border-layout-border flex h-[50px] items-center justify-between border-b bg-gray-100 p-3 py-2">
          <span className="text-sm font-medium">Resident Info</span>
          {/* <MoreOptionMenu
            varient="text"
            size="small"
            menu={[
              {
                label: 'Edit',
                onClick: () => {},
              },
            ]}
          /> */}
        </div>
        <div className="rounded-md">
          {Object.entries(ResidentDetails).map(([key, data], index) => {
            const isOpen = openResidentCard === key;
            const isLastItem =
              index === Object.keys(ResidentDetails).length - 1;
            const DownIcon = getIconsHandler(AppIcon.DOWN);

            return (
              <div key={key}>
                <div
                  onClick={() => setResidentCard((e) => (e == key ? '' : key))}
                  className={`border-layout-border flex cursor-pointer items-center justify-between ${isLastItem && !isOpen ? '' : 'border-b'} p-3 py-2`}
                >
                  <span className="text-xs font-medium">{key}</span>
                  <div className="text-text-secondary text-xs">
                    <DownIcon className={`${isOpen ? '' : '-rotate-90'} `} />
                  </div>
                </div>
                {isOpen && (
                  <div
                    className={`border-layout-border flex flex-col gap-1 ${isLastItem ? '' : 'border-b'} px-3 py-2`}
                  >
                    {Object.entries(data).map(([key, value]) => {
                      return (
                        <div
                          className="text-text-secondary grid grid-cols-2 items-center gap-2 text-xs"
                          key={key}
                        >
                          <span className="">{key}:</span>
                          <div className="text-text-primary overflow-clip text-ellipsis">
                            {typeof value == 'object'
                              ? dateFormatter(value)
                              : value || 'N/A'}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Medical Information */}
      <div className="border-layout-border rounded-md border">
        <div className="border-layout-border flex h-[50px] items-center justify-between border-b bg-gray-50 p-3 py-2">
          <span className="text-sm font-medium">Medical History</span>
          {/* <MoreOptionMenu
            size="small"
            varient="text"
            menu={[
              {
                label: 'Edit',
                onClick: () => {},
              },
            ]}
          /> */}
        </div>
        <div className="">
          {Object.entries(MedicalHistory).map(([key, data], index) => {
            const isOpen = openMedicalCard === key;
            const isLastItem = index === Object.keys(MedicalHistory).length - 1;
            const DownIcon = getIconsHandler(AppIcon.DOWN);

            return (
              <div key={key}>
                <div
                  onClick={() => setMedicalCard((e) => (e == key ? '' : key))}
                  className={`border-layout-border flex cursor-pointer items-center justify-between ${isLastItem && !isOpen ? '' : 'border-b'} p-3 py-2`}
                >
                  <span className="text-xs font-medium">{key}</span>
                  <div className="text-text-secondary text-xs">
                    <DownIcon className={`${isOpen ? '' : '-rotate-90'} `} />
                  </div>
                </div>
                {isOpen && (
                  <div
                    className={`border-layout-border flex flex-col gap-1 text-xs ${isLastItem ? '' : 'border-b'} px-3 py-2`}
                  >
                    {data?.length
                      ? data?.map((e, key) => {
                          return <div key={key}>- {e}</div>;
                        })
                      : 'N/A'}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
