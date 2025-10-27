import { memo } from 'react';
import { useFormikContext } from 'formik';

import { InputFieldWrapper, MyFormWrapper, MyInput } from '@/components';
import { type AdmissionIntakeForm, type Form } from '@/interfaces';

import {
  AboriginalTorres,
  AdmmissionIntakeFormik,
  PowerOfAttorneyType,
  PrefferredContactMethod,
  RelationShipResident,
} from './helpers';

export default function AdmissionIntake({
  isViewMode,
}: {
  isViewMode: boolean;
}) {
  const {
    values: { data: values },
  } = useFormikContext<Form<AdmissionIntakeForm>>();
  return (
    <div className="flex flex-col gap-4">
      <MyInput
        inputType="date"
        isViewMode={isViewMode}
        name="date"
        isRequired
        label="Date"
      />
      <ResidentInformation isViewMode={isViewMode} />
      <ContactInformation
        isViewMode={isViewMode}
        has_power_of_attorney={values?.power_of_attorney?.has_power_of_attorney}
      />
      <GeneralPractitioner isViewMode={isViewMode} />
      <InsuranceDetails
        isViewMode={isViewMode}
        has_private_health_insurance={
          !!values?.insurance_details?.has_private_health_insurance
        }
      />
    </div>
  );
}

const ResidentInformation = memo(({ isViewMode }: { isViewMode: boolean }) => {
  return (
    <MyFormWrapper title="1. Admission Details">
      <div className="flex flex-col gap-4">
        <InputFieldWrapper>
          <MyInput
            isViewMode={isViewMode}
            inputType="text"
            label="Medicare Number"
            name="data.medicare_number"
            placeholder="Medicare Number"
          />
        </InputFieldWrapper>
        <InputFieldWrapper>
          <MyInput
            isViewMode={isViewMode}
            inputType="text"
            label="Medicare INR"
            name="data.medicare_irn"
            placeholder="Medicare INR"
          />
        </InputFieldWrapper>
        <InputFieldWrapper>
          <MyInput
            isViewMode={isViewMode}
            inputType="date"
            label="Medicare Expiry Date"
            name="data.medicare_expiry_date"
            placeholder="Medicare Expiry Date"
          />
        </InputFieldWrapper>
        <InputFieldWrapper>
          <MyInput
            isViewMode={isViewMode}
            inputType="text"
            label="DVA Number"
            name="data.dva_number"
            placeholder="DVA Number"
          />
        </InputFieldWrapper>
        <InputFieldWrapper>
          <MyInput
            isViewMode={isViewMode}
            inputType="text"
            label="Passport Number"
            name="data.passport_number"
            placeholder="Passport Number"
          />
        </InputFieldWrapper>
        <InputFieldWrapper>
          <MyInput
            isViewMode={isViewMode}
            inputType="text"
            label="Nationality"
            name="data.nationality"
            placeholder="Nationality"
          />
        </InputFieldWrapper>
        <InputFieldWrapper>
          <MyInput
            isViewMode={isViewMode}
            inputType="text"
            label="Ethnicity"
            name="data.ethnicity"
            placeholder="Ethnicity"
          />
        </InputFieldWrapper>

        <InputFieldWrapper>
          <MyInput
            isViewMode={isViewMode}
            inputType="select"
            options={AboriginalTorres?.map((e) => ({
              label: e,
              value: e,
            }))}
            label="Aboriginal and/or Torres Strait Islander Status"
            name="data.aboriginal_torres_strait_islander"
          />
        </InputFieldWrapper>
      </div>
    </MyFormWrapper>
  );
});

const ContactInformation = memo(
  ({
    has_power_of_attorney,
    isViewMode,
  }: {
    has_power_of_attorney: boolean;
    isViewMode: boolean;
  }) => {
    return (
      <MyFormWrapper title="2. Contact Information Section">
        <div className="flex flex-col gap-4">
          <h3>Primary Contact</h3>
          <InputFieldWrapper>
            <MyInput
              isViewMode={isViewMode}
              inputType="text"
              label="Full Name"
              name="data.primary_contact_information.full_name"
              placeholder="Full Name"
            />
          </InputFieldWrapper>
          <InputFieldWrapper>
            <MyInput
              isViewMode={isViewMode}
              inputType="select"
              options={RelationShipResident?.map((e) => ({
                label: e,
                value: e,
              }))}
              label="Relation to resident"
              name="data.primary_contact_information.relationship"
            />
          </InputFieldWrapper>

          <InputFieldWrapper>
            <MyInput
              isViewMode={isViewMode}
              inputType="text"
              label="Phone Number"
              name="data.primary_contact_information.phone"
              placeholder="Phone Number"
            />
          </InputFieldWrapper>

          <InputFieldWrapper>
            <MyInput
              isViewMode={isViewMode}
              inputType="text"
              label="Email"
              name="data.primary_contact_information.email"
              placeholder="abc@gmail.com"
            />
          </InputFieldWrapper>

          <InputFieldWrapper>
            <MyInput
              isViewMode={isViewMode}
              inputType="text"
              label="Address"
              name="data.primary_contact_information.address"
              placeholder="Address"
            />
          </InputFieldWrapper>

          <InputFieldWrapper>
            <MyInput
              isViewMode={isViewMode}
              inputType="select"
              options={PrefferredContactMethod?.map((e) => ({
                label: e,
                value: e,
              }))}
              label="Prefferred Contact Method"
              name="data.primary_contact_information.preferred_contact_method"
            />
          </InputFieldWrapper>

          <h3>Secondary Contact</h3>

          <InputFieldWrapper>
            <MyInput
              isViewMode={isViewMode}
              inputType="text"
              label="Full Name"
              name="data.secondary_contact_information.full_name"
              placeholder="Full Name"
            />
          </InputFieldWrapper>
          <InputFieldWrapper>
            <MyInput
              isViewMode={isViewMode}
              inputType="select"
              options={RelationShipResident?.map((e) => ({
                label: e,
                value: e,
              }))}
              label="Relation to resident"
              name="data.secondary_contact_information.relationship"
            />
          </InputFieldWrapper>

          <InputFieldWrapper>
            <MyInput
              isViewMode={isViewMode}
              inputType="text"
              label="Phone Number"
              name="data.secondary_contact_information.phone"
              placeholder="Phone Number"
            />
          </InputFieldWrapper>

          <InputFieldWrapper>
            <MyInput
              isViewMode={isViewMode}
              inputType="text"
              label="Email"
              name="data.secondary_contact_information.email"
              placeholder="abc@gmail.com"
            />
          </InputFieldWrapper>

          <InputFieldWrapper>
            <MyInput
              isViewMode={isViewMode}
              inputType="text"
              label="Address"
              name="data.secondary_contact_information.address"
              placeholder="Address"
            />
          </InputFieldWrapper>

          <InputFieldWrapper>
            <MyInput
              isViewMode={isViewMode}
              inputType="select"
              options={PrefferredContactMethod?.map((e) => ({
                label: e,
                value: e,
              }))}
              label="Prefferred Contact Method"
              name="data.secondary_contact_information.preferred_contact_method"
            />
          </InputFieldWrapper>

          <h3>Power of Attorney (POA) Details</h3>

          <InputFieldWrapper>
            <MyInput
              isViewMode={isViewMode}
              radioOptions={[
                {
                  label: 'Yes',
                  value: true,
                },
                {
                  label: 'No',
                  value: false,
                },
              ]}
              isCreatable
              inputType="radio"
              label="Do you have a Power of Attorney?"
              name="data.power_of_attorney.has_power_of_attorney"
            />
          </InputFieldWrapper>

          {has_power_of_attorney && (
            <>
              <InputFieldWrapper>
                <MyInput
                  isViewMode={isViewMode}
                  inputType="select"
                  options={PowerOfAttorneyType?.map((e) => ({
                    label: e,
                    value: e,
                  }))}
                  label="Type of Power of Attorney"
                  name="data.power_of_attorney.type_of_power_of_attorney"
                />
              </InputFieldWrapper>

              <InputFieldWrapper>
                <MyInput
                  isViewMode={isViewMode}
                  inputType="text"
                  label="Full Name of POA Holder"
                  name="data.power_of_attorney.full_name_of_holder"
                  placeholder="Full Name"
                />
              </InputFieldWrapper>
              <InputFieldWrapper>
                <MyInput
                  isViewMode={isViewMode}
                  inputType="select"
                  options={RelationShipResident?.map((e) => ({
                    label: e,
                    value: e,
                  }))}
                  label="Relation to resident"
                  name="data.power_of_attorney.relationship"
                />
              </InputFieldWrapper>

              <InputFieldWrapper>
                <MyInput
                  isViewMode={isViewMode}
                  inputType="text"
                  label="Phone Number"
                  name="data.power_of_attorney.phone"
                  placeholder="Phone Number"
                />
              </InputFieldWrapper>

              <InputFieldWrapper>
                <MyInput
                  isViewMode={isViewMode}
                  inputType="text"
                  label="Email"
                  name="data.power_of_attorney.email"
                  placeholder="abc@gmail.com"
                />
              </InputFieldWrapper>

              <InputFieldWrapper>
                <MyInput
                  isViewMode={isViewMode}
                  inputType="text"
                  label="Address"
                  name="data.power_of_attorney.address"
                  placeholder="Address"
                />
              </InputFieldWrapper>

              <InputFieldWrapper>
                <MyInput
                  isViewMode={isViewMode}
                  inputType="text-area"
                  label="Additional Notes"
                  name="data.power_of_attorney.notes"
                  placeholder="Additional Notes"
                />
              </InputFieldWrapper>
            </>
          )}
        </div>
      </MyFormWrapper>
    );
  }
);

const GeneralPractitioner = memo(({ isViewMode }: { isViewMode: boolean }) => {
  return (
    <MyFormWrapper title="3.  General Practitioner (GP) Details">
      <div className="flex flex-col gap-4">
        <InputFieldWrapper>
          <MyInput
            isViewMode={isViewMode}
            inputType="text"
            label="Full Name"
            name="data.general_practitioner.full_name"
            placeholder="Full Name"
          />
        </InputFieldWrapper>

        <InputFieldWrapper>
          <MyInput
            isViewMode={isViewMode}
            inputType="text"
            label="Clinic Name"
            name="data.general_practitioner.clinic_name"
            placeholder="Clinic Name"
          />
        </InputFieldWrapper>

        <InputFieldWrapper>
          <MyInput
            isViewMode={isViewMode}
            inputType="text"
            label="Fax Number"
            name="data.general_practitioner.fax_number"
            placeholder="ax Number"
          />
        </InputFieldWrapper>

        <InputFieldWrapper>
          <MyInput
            isViewMode={isViewMode}
            inputType="text"
            label="Email"
            name="data.general_practitioner.email"
            placeholder="Email"
          />
        </InputFieldWrapper>
        <InputFieldWrapper>
          <MyInput
            isViewMode={isViewMode}
            inputType="text"
            label="Phone"
            name="data.general_practitioner.phone"
            placeholder="Phone"
          />
        </InputFieldWrapper>

        <InputFieldWrapper>
          <MyInput
            isViewMode={isViewMode}
            inputType="text"
            label="Address"
            name="data.general_practitioner.address"
            placeholder="Address"
          />
        </InputFieldWrapper>
      </div>
    </MyFormWrapper>
  );
});

const InsuranceDetails = memo(
  ({
    has_private_health_insurance,
    isViewMode,
  }: {
    has_private_health_insurance: boolean;
    isViewMode: boolean;
  }) => {
    return (
      <MyFormWrapper title="4. Insurance Details">
        <div className="flex flex-col gap-4">
          <InputFieldWrapper>
            <MyInput
              isViewMode={isViewMode}
              radioOptions={[
                {
                  label: 'Yes',
                  value: true,
                },
                {
                  label: 'No',
                  value: false,
                },
              ]}
              isCreatable
              inputType="radio"
              label="Has Private Health Insurance?"
              name="data.insurance_details.has_private_health_insurance"
            />
          </InputFieldWrapper>
          {has_private_health_insurance && (
            <>
              <InputFieldWrapper>
                <MyInput
                  isViewMode={isViewMode}
                  isCreatable
                  inputType="date"
                  label="When did the restrictive practice begin to be used?"
                  name="data.restrictive_practice.start_date"
                />
              </InputFieldWrapper>

              <InputFieldWrapper>
                <MyInput
                  isViewMode={isViewMode}
                  inputType="text"
                  label="Health Fund Name"
                  name="data.insurance_details.health_fund_name"
                  placeholder="Health Fund Name"
                />
              </InputFieldWrapper>

              <InputFieldWrapper>
                <MyInput
                  isViewMode={isViewMode}
                  inputType="text"
                  label="Membership Number"
                  name="data.insurance_details.membership_number"
                  placeholder="Membership Number"
                />
              </InputFieldWrapper>

              <InputFieldWrapper>
                <MyInput
                  isViewMode={isViewMode}
                  inputType="text"
                  label="Other Insurance Type"
                  name="data.insurance_details.other_insurance_type"
                  placeholder="Other Insurance Type"
                />
              </InputFieldWrapper>

              <InputFieldWrapper>
                <MyInput
                  isViewMode={isViewMode}
                  inputType="date"
                  label="Policy Start Date"
                  name="data.insurance_details.policy_start_date"
                  placeholder="Policy Start Date"
                />
              </InputFieldWrapper>

              <InputFieldWrapper>
                <MyInput
                  isViewMode={isViewMode}
                  inputType="date"
                  label="Policy Expiry Date"
                  name="data.insurance_details.policy_expiry_date"
                  placeholder="Policy Expiry Date"
                />
              </InputFieldWrapper>

              <InputFieldWrapper>
                <MyInput
                  isViewMode={isViewMode}
                  inputType="text"
                  label="Health Fund Contact Number"
                  name="data.insurance_details.health_fund_contact_number"
                  placeholder="Health Fund Contact Number"
                />
              </InputFieldWrapper>

              <InputFieldWrapper>
                <MyInput
                  isViewMode={isViewMode}
                  inputType="text-area"
                  label="Additional Notes"
                  name="data.insurance_details.notes"
                  placeholder="Additional Notes"
                />
              </InputFieldWrapper>
            </>
          )}
        </div>
      </MyFormWrapper>
    );
  }
);
export { AdmmissionIntakeFormik };
