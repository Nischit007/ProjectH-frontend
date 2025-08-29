import { memo } from 'react';
import { Formik, Form } from 'formik';

import {
  FormSubmitButton,
  InputFieldWrapper,
  MyFormWrapper,
  MyInput,
  ResidentDetails,
} from '@/components';
import {
  AboriginalTorres,
  AdmmissionIntakeFormik,
  PowerOfAttorneyType,
  PrefferredContactMethod,
  RelationShipResident,
} from './helpers';
import { residents } from '@/utils/mock/residentData';

export default function AdmissionIntake() {
  const onSubmit = () => {};
  return (
    <Formik
      onSubmit={onSubmit}
      initialValues={AdmmissionIntakeFormik.initialValues({})}
      validationSchema={AdmmissionIntakeFormik.validationSchema}
    >
      {({ values }) => {
        return (
          <Form className="flex flex-col gap-4">
            <ResidentDetails resident={residents[0]} />
            <ResidentInformation />
            <ContactInformation
              has_power_of_attorney={
                values?.power_of_attorney?.has_power_of_attorney
              }
            />
            <GeneralPractitioner />
            <InsuranceDetails
              has_private_health_insurance={
                values?.insurance_details.has_private_health_insurance
              }
            />
            <FormSubmitButton
              discardButton={{ label: 'Save in Progress' }}
              submitButton={{
                label: 'Completed',
              }}
            />
          </Form>
        );
      }}
    </Formik>
  );
}

const ResidentInformation = memo(() => {
  return (
    <MyFormWrapper title="1. Resident Admission Details Form">
      <div className="flex flex-col gap-4">
        <InputFieldWrapper>
          <MyInput
            inputType="text"
            label="Full Name"
            name="resident_information.resident.full_name"
            placeholder="Full Name"
          />
        </InputFieldWrapper>
        <InputFieldWrapper>
          <MyInput
            inputType="date"
            label="Date of birth"
            name="resident_information.resident.birth_date"
            placeholder="DOB"
          />
        </InputFieldWrapper>
        <InputFieldWrapper>
          <MyInput
            inputType="text"
            label="Phone Number"
            name="resident_information.resident.phone"
            placeholder="Phone Number"
          />
        </InputFieldWrapper>
        <InputFieldWrapper>
          <MyInput
            inputType="text"
            label="Email"
            name="resident_information.resident.email"
            placeholder="abc@gmail.com"
          />
        </InputFieldWrapper>
        <InputFieldWrapper>
          <MyInput
            inputType="text"
            label="Address"
            name="resident_information.resident.address"
            placeholder="Address"
          />
        </InputFieldWrapper>
        <InputFieldWrapper>
          <MyInput
            inputType="text"
            label="Medicare Number"
            name="resident_information.medicare_number"
            placeholder="Medicare Number"
          />
        </InputFieldWrapper>
        <InputFieldWrapper>
          <MyInput
            inputType="text"
            label="Medicare INR"
            name="resident_information.medicare_inr"
            placeholder="Medicare INR"
          />
        </InputFieldWrapper>
        <InputFieldWrapper>
          <MyInput
            inputType="date"
            label="Medicare Expiry Date"
            name="resident_information.medicare_expiry_date"
            placeholder="Medicare Expiry Date"
          />
        </InputFieldWrapper>
        <InputFieldWrapper>
          <MyInput
            inputType="text"
            label="DVA Number"
            name="resident_information.dva_number"
            placeholder="DVA Number"
          />
        </InputFieldWrapper>
        <InputFieldWrapper>
          <MyInput
            inputType="text"
            label="Password Number"
            name="resident_information.password_number"
            placeholder="Password Number"
          />
        </InputFieldWrapper>
        <InputFieldWrapper>
          <MyInput
            inputType="text"
            label="Ethnicity"
            name="resident_information.ethnicity"
            placeholder="Ethnicity"
          />
        </InputFieldWrapper>

        <InputFieldWrapper>
          <MyInput
            inputType="select"
            options={AboriginalTorres?.map((e) => ({
              label: e,
              value: e,
            }))}
            label="Aboriginal and/or Torres Strait Islander Status"
            name="resident_information.aboriginal_torres_strait_islander"
          />
        </InputFieldWrapper>
      </div>
    </MyFormWrapper>
  );
});

const ContactInformation = memo(
  ({ has_power_of_attorney }: { has_power_of_attorney: boolean }) => {
    return (
      <MyFormWrapper title="2. Contact Information Section">
        <div className="flex flex-col gap-4">
          <h3>Primary Contact</h3>
          <InputFieldWrapper>
            <MyInput
              inputType="text"
              label="Full Name"
              name="primary_contact_information.full_name"
              placeholder="Full Name"
            />
          </InputFieldWrapper>
          <InputFieldWrapper>
            <MyInput
              inputType="select"
              options={RelationShipResident?.map((e) => ({
                label: e,
                value: e,
              }))}
              label="Relation to resident"
              name="primary_contact_information.relation_resident"
            />
          </InputFieldWrapper>

          <InputFieldWrapper>
            <MyInput
              inputType="text"
              label="Phone Number"
              name="primary_contact_information.phone"
              placeholder="Phone Number"
            />
          </InputFieldWrapper>

          <InputFieldWrapper>
            <MyInput
              inputType="text"
              label="Email"
              name="primary_contact_information.email"
              placeholder="abc@gmail.com"
            />
          </InputFieldWrapper>

          <InputFieldWrapper>
            <MyInput
              inputType="text"
              label="Address"
              name="primary_contact_information.address"
              placeholder="Address"
            />
          </InputFieldWrapper>

          <InputFieldWrapper>
            <MyInput
              inputType="select"
              options={PrefferredContactMethod?.map((e) => ({
                label: e,
                value: e,
              }))}
              label="Prefferred Contact Method"
              name="primary_contact_information.prefferred_contact_method"
            />
          </InputFieldWrapper>

          <h3>Secondary Contact</h3>

          <InputFieldWrapper>
            <MyInput
              inputType="text"
              label="Full Name"
              name="secondary_contact_information.full_name"
              placeholder="Full Name"
            />
          </InputFieldWrapper>
          <InputFieldWrapper>
            <MyInput
              inputType="select"
              options={RelationShipResident?.map((e) => ({
                label: e,
                value: e,
              }))}
              label="Relation to resident"
              name="secondary_contact_information.relation_resident"
            />
          </InputFieldWrapper>

          <InputFieldWrapper>
            <MyInput
              inputType="text"
              label="Phone Number"
              name="secondary_contact_information.phone"
              placeholder="Phone Number"
            />
          </InputFieldWrapper>

          <InputFieldWrapper>
            <MyInput
              inputType="text"
              label="Email"
              name="secondary_contact_information.email"
              placeholder="abc@gmail.com"
            />
          </InputFieldWrapper>

          <InputFieldWrapper>
            <MyInput
              inputType="text"
              label="Address"
              name="secondary_contact_information.address"
              placeholder="Address"
            />
          </InputFieldWrapper>

          <InputFieldWrapper>
            <MyInput
              inputType="select"
              options={PrefferredContactMethod?.map((e) => ({
                label: e,
                value: e,
              }))}
              label="Prefferred Contact Method"
              name="secondary_contact_information.prefferred_contact_method"
            />
          </InputFieldWrapper>

          <h3>Power of Attorney (POA) Details</h3>

          <InputFieldWrapper>
            <MyInput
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
              name="power_of_attorney.has_power_of_attorney"
            />
          </InputFieldWrapper>

          {has_power_of_attorney && (
            <>
              <InputFieldWrapper>
                <MyInput
                  inputType="select"
                  options={PowerOfAttorneyType?.map((e) => ({
                    label: e,
                    value: e,
                  }))}
                  label="Type of Power of Attorney"
                  name="power_of_attorney.type_of_power_of_attorney"
                />
              </InputFieldWrapper>

              <InputFieldWrapper>
                <MyInput
                  inputType="text"
                  label="Full Name of POA Holder"
                  name="power_of_attorney.full_name_of_holder"
                  placeholder="Full Name"
                />
              </InputFieldWrapper>
              <InputFieldWrapper>
                <MyInput
                  inputType="select"
                  options={RelationShipResident?.map((e) => ({
                    label: e,
                    value: e,
                  }))}
                  label="Relation to resident"
                  name="power_of_attorney.relation_resident"
                />
              </InputFieldWrapper>

              <InputFieldWrapper>
                <MyInput
                  inputType="text"
                  label="Phone Number"
                  name="power_of_attorney.phone"
                  placeholder="Phone Number"
                />
              </InputFieldWrapper>

              <InputFieldWrapper>
                <MyInput
                  inputType="text"
                  label="Email"
                  name="power_of_attorney.email"
                  placeholder="abc@gmail.com"
                />
              </InputFieldWrapper>

              <InputFieldWrapper>
                <MyInput
                  inputType="text"
                  label="Address"
                  name="power_of_attorney.address"
                  placeholder="Address"
                />
              </InputFieldWrapper>

              <InputFieldWrapper>
                <MyInput
                  inputType="text-area"
                  label="Additional Notes"
                  name="power_of_attorney.notes"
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

const GeneralPractitioner = memo(() => {
  return (
    <MyFormWrapper title="3.  General Practitioner (GP) Details">
      <div className="flex flex-col gap-4">
        <InputFieldWrapper>
          <MyInput
            inputType="text"
            label="GP Full Name"
            name="general_practitioner.gp_full_name"
            placeholder="Full Name"
          />
        </InputFieldWrapper>

        <InputFieldWrapper>
          <MyInput
            inputType="text"
            label="GP Clinic Name"
            name="general_practitioner.gp_clinic_name"
            placeholder="GP Clinic Name"
          />
        </InputFieldWrapper>

        <InputFieldWrapper>
          <MyInput
            inputType="text"
            label="GP Phone Number"
            name="general_practitioner.gp_phone"
            placeholder="GP Phone Number"
          />
        </InputFieldWrapper>

        <InputFieldWrapper>
          <MyInput
            inputType="text"
            label="GP Fax Number"
            name="general_practitioner.gp_fax_number"
            placeholder="GP Fax Number"
          />
        </InputFieldWrapper>

        <InputFieldWrapper>
          <MyInput
            inputType="text"
            label="GP Email"
            name="general_practitioner.gp_email"
            placeholder="GP Email"
          />
        </InputFieldWrapper>

        <InputFieldWrapper>
          <MyInput
            inputType="text"
            label="GP Address"
            name="general_practitioner.gp_address"
            placeholder="GP Address"
          />
        </InputFieldWrapper>
      </div>
    </MyFormWrapper>
  );
});

const InsuranceDetails = memo(
  ({
    has_private_health_insurance,
  }: {
    has_private_health_insurance: boolean;
  }) => {
    return (
      <MyFormWrapper title="4. Insurance Details">
        <div className="flex flex-col gap-4">
          <InputFieldWrapper>
            <MyInput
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
              name="insurance_details.has_private_health_insurance"
            />
          </InputFieldWrapper>
          {has_private_health_insurance && (
            <>
              <InputFieldWrapper>
                <MyInput
                  isCreatable
                  inputType="date"
                  label="When did the restrictive practice begin to be used?"
                  name="restrictive_practice.start_date"
                />
              </InputFieldWrapper>

              <InputFieldWrapper>
                <MyInput
                  inputType="text"
                  label="Health Fund Name"
                  name="insurance_details.health_fund_name"
                  placeholder="Health Fund Name"
                />
              </InputFieldWrapper>

              <InputFieldWrapper>
                <MyInput
                  inputType="text"
                  label="Membership Number"
                  name="insurance_details.membership_number"
                  placeholder="Membership Number"
                />
              </InputFieldWrapper>

              <InputFieldWrapper>
                <MyInput
                  inputType="text"
                  label="Other Insurance Type"
                  name="insurance_details.other_insurance_type"
                  placeholder="Other Insurance Type"
                />
              </InputFieldWrapper>

              <InputFieldWrapper>
                <MyInput
                  inputType="date"
                  label="Policy Start Date"
                  name="insurance_details.policy_start_date"
                  placeholder="Policy Start Date"
                />
              </InputFieldWrapper>

              <InputFieldWrapper>
                <MyInput
                  inputType="date"
                  label="Policy Expiry Date"
                  name="insurance_details.policy_expiry_date"
                  placeholder="Policy Expiry Date"
                />
              </InputFieldWrapper>

              <InputFieldWrapper>
                <MyInput
                  inputType="text"
                  label="Health Fund Contact Number"
                  name="insurance_details.health_fund_contact_number"
                  placeholder="Health Fund Contact Number"
                />
              </InputFieldWrapper>

              <InputFieldWrapper>
                <MyInput
                  inputType="text-area"
                  label="Additional Notes"
                  name="insurance_details.notes"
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
