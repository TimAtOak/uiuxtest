import { useState, forwardRef, useImperativeHandle } from 'react';
import {
  Dropdown,
  Field,
  Input,
  Option,
  Switch,
  Text,
} from '@fluentui/react-components';
import type { CustomerFormData, CustomerStatus } from '../models/Customer';
import { hasValidationErrors, validateCustomer, type ValidationErrors } from '../utils/validation';
import styles from './CustomerForm.module.css';

interface CustomerFormProps {
  initialData: CustomerFormData;
  isSaving?: boolean;
  onSubmit: (data: CustomerFormData) => Promise<void>;
}

export interface CustomerFormHandle {
  submit: () => void;
}

const countryOptions = [
  'Germany', 'Switzerland', 'France', 'Italy', 'Poland', 'United Kingdom',
  'Netherlands', 'Czech Republic', 'Spain', 'Austria', 'Sweden', 'Norway',
  'Portugal', 'Denmark', 'Belgium', 'Ireland', 'Greece', 'Hungary',
  'Slovakia', 'Cyprus',
];

export const CustomerForm = forwardRef<CustomerFormHandle, CustomerFormProps>(
  ({ initialData, isSaving = false, onSubmit }, ref) => {
    const [formData, setFormData] = useState<CustomerFormData>(initialData);
    const [errors, setErrors] = useState<ValidationErrors>({});
    const [submitted, setSubmitted] = useState(false);

    const updateField = <K extends keyof CustomerFormData>(field: K, value: CustomerFormData[K]) => {
      setFormData((prev) => ({ ...prev, [field]: value }));
    };

    const handleSubmit = async () => {
      const validationErrors = validateCustomer(formData);
      setErrors(validationErrors);
      setSubmitted(true);
      if (hasValidationErrors(validationErrors)) return;
      await onSubmit(formData);
    };

    useImperativeHandle(ref, () => ({ submit: handleSubmit }));

    const fieldError = (field: keyof ValidationErrors) =>
      submitted && errors[field] ? errors[field] : undefined;

    const validationState = (field: keyof ValidationErrors) =>
      fieldError(field) ? ('error' as const) : ('none' as const);

    return (
      <div className={styles.form}>
        {/* Company */}
        <div className={styles.row}>
          <Field
            label="Company Name"
            validationMessage={fieldError('company')}
            validationState={validationState('company')}
            className={styles.fieldWide}
          >
            <Input
              value={formData.company}
              onChange={(_e, data) => updateField('company', data.value)}
              placeholder="Company name"
              disabled={isSaving}
            />
          </Field>
          <Field
            label="Customer Nr."
            validationMessage={fieldError('customerNumber')}
            validationState={validationState('customerNumber')}
            className={styles.fieldNarrow}
          >
            <Input
              value={formData.customerNumber}
              onChange={(_e, data) => updateField('customerNumber', data.value)}
              disabled={isSaving}
            />
          </Field>
        </div>

        {/* Contact */}
        <div className={styles.row}>
          <Field
            label="First Name"
            validationMessage={fieldError('firstName')}
            validationState={validationState('firstName')}
            className={styles.fieldThird}
          >
            <Input
              value={formData.firstName}
              onChange={(_e, data) => updateField('firstName', data.value)}
              placeholder="First name"
              disabled={isSaving}
            />
          </Field>
          <Field
            label="Last Name"
            validationMessage={fieldError('lastName')}
            validationState={validationState('lastName')}
            className={styles.fieldThird}
          >
            <Input
              value={formData.lastName}
              onChange={(_e, data) => updateField('lastName', data.value)}
              placeholder="Last name"
              disabled={isSaving}
            />
          </Field>
          <Field
            label="Email"
            validationMessage={fieldError('email')}
            validationState={validationState('email')}
            className={styles.fieldThird}
          >
            <Input
              type="email"
              value={formData.email}
              onChange={(_e, data) => updateField('email', data.value)}
              placeholder="email@example.com"
              disabled={isSaving}
            />
          </Field>
        </div>

        {/* Location */}
        <div className={styles.row}>
          <Field
            label="Phone"
            validationMessage={fieldError('phone')}
            validationState={validationState('phone')}
            className={styles.fieldThird}
          >
            <Input
              value={formData.phone}
              onChange={(_e, data) => updateField('phone', data.value)}
              placeholder="+49 ..."
              disabled={isSaving}
            />
          </Field>
          <Field
            label="City"
            validationMessage={fieldError('city')}
            validationState={validationState('city')}
            className={styles.fieldThird}
          >
            <Input
              value={formData.city}
              onChange={(_e, data) => updateField('city', data.value)}
              placeholder="City"
              disabled={isSaving}
            />
          </Field>
          <Field
            label="Country"
            validationMessage={fieldError('country')}
            validationState={validationState('country')}
            className={styles.fieldThird}
          >
            <Dropdown
              value={formData.country || ''}
              selectedOptions={formData.country ? [formData.country] : []}
              onOptionSelect={(_e, data) => updateField('country', data.optionValue ?? '')}
              placeholder="Select country"
              disabled={isSaving}
              className={styles.dropdown}
            >
              {countryOptions.map((country) => (
                <Option key={country} value={country}>
                  {country}
                </Option>
              ))}
            </Dropdown>
          </Field>
        </div>

        {/* Status */}
        <div className={styles.statusSection}>
          <Text size={300} weight="semibold" className={styles.statusLabel}>
            Customer Status
          </Text>
          <Switch
            checked={formData.status === 'Active'}
            onChange={(_e, data) =>
              updateField('status', (data.checked ? 'Active' : 'Inactive') as CustomerStatus)
            }
            label={
              formData.status === 'Active'
                ? 'Active — can receive invoices'
                : 'Inactive — archived'
            }
            disabled={isSaving}
          />
        </div>

        {submitted && hasValidationErrors(errors) && (
          <Text className={styles.globalError} size={300}>
            Some fields contain errors. Please check your input.
          </Text>
        )}
      </div>
    );
  },
);

CustomerForm.displayName = 'CustomerForm';
