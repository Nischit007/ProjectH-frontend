import { useState } from 'react';
import { MoreOptionMenu } from '@/components';
import { AppIcon } from '@/interfaces';
import { dateFormatter, getIconsHandler } from '@/utils';
import { residents } from '@/utils/mock/residentData';

export default function ResdientInformationSection() {
  const residentDetails = residents[0];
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
      'Medicare Number': '0192352781',
      'Medicare IRM': '14298',
      'Medicare Expiry Date': new Date(),
      'DVA Number': 'DI-09',
      'Passport / ID Number': 'POR-01923',
      Nationality: 'Indian',
      Ethnicity: '',
      'Aboriginal and/or Torres Strait Islander Status': 'Neither',
    },
    'Primary Contact': {
      Name: 'Bibek Shrestha',
      Relationship: 'Friend',
      Phone: '9866123983',
      Address: 'Kathmandu',
      'Preferred Contact Method': 'Phone',
    },
    'Secondary Contact': {
      Name: 'Ram Tharu',
      Relationship: 'Friend',
      Phone: '9866123983',
      Address: 'Kathmandu',
      'Preferred Contact Method': 'Phone',
    },
    'Power of Atttorney (POA)': {
      Type: 'Financial',
      Name: 'Bibek Shrestha',
      Relationship: 'Friend',
      Phone: '9866123983',
      Email: 'bbks@gmail.com',
      Address: 'Kathmandu',
      'Address Notes': 'Near Shila Pharmacy',
    },
    'General Practitioner': {
      Name: 'Bibek Shrestha',
      'Clinic Name': 'Shila Pharmacy',
      Phone: '9866123983',
      Email: 'bbks@gmail.com',
      Fax: '',
      Address: 'Kathmandu',
    },
    Insurance: {
      'Has Private Health Insurance?': 'Yes',
      'Health Fund Name': 'Techro Health Insurance',
      'Membership Number': 'HT-2002-09',
      'Other Insurance Type': '',
      'Policy Start Date': new Date(),
      'Policy Expiry Date': new Date(),
      'Health Fund Contact Number': '',
      'Additional Notes': '',
    },
  };

  const MedicalHistory = {
    'Current Diagnoses': [
      'Hypertension (HTN)',
      'Hyperlipidaemia',
      'Osteoarthritis – bilateral knees',
      ' Gastroesophageal Reflux Disease (GORD)',
      'Mild Cognitive Impairment',
    ],
    'Past Medical History': [
      'COVID-19 (Recovered, July 2022)',
      'Falls (x2 in past 12 months, no major injury)',
      'Ischaemic Heart Disease (diagnosed 2015, stable)',
      'Depression (resolved, no current treatment)',
    ],
    'Surgical History': [
      ' Cataract surgery – right eye (2021)',
      'Appendectomy (1998)',
      'Total knee replacement – left (2016)',
    ],
    'Vaccination History': [
      'COVID-19 – 4 doses (last in March 2023)',
      'Influenza – April 2024',
      'Pneumococcal – 2022',
      'Tetanus – 2021',
    ],
  };
  return (
    <div className="hide-scrollbar flex h-full flex-col gap-4 overflow-scroll rounded-md bg-white p-2">
      {/* Resident Information */}
      <div className="border-layout-border rounded-md border">
        <div className="border-layout-border flex h-[50px] items-center justify-between border-b bg-gray-100 p-3 py-2">
          <span className="text-sm font-medium">Resident Info</span>
          <MoreOptionMenu
            varient="text"
            size="small"
            menu={[
              {
                label: 'Edit',
                onClick: () => {},
              },
            ]}
          />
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
                          className="text-text-secondary grid grid-cols-3 items-start gap-2 text-xs"
                          key={key}
                        >
                          <span>{key}:</span>
                          <div className="text-text-primary col-span-2 overflow-clip text-ellipsis">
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
          <MoreOptionMenu
            size="small"
            varient="text"
            menu={[
              {
                label: 'Edit',
                onClick: () => {},
              },
            ]}
          />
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
                    {data?.map((e, key) => {
                      return <div key={key}>- {e}</div>;
                    })}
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
