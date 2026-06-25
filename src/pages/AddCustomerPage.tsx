import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Spinner, Text } from '@fluentui/react-components';
import { CustomerForm, type CustomerFormHandle } from '../components/CustomerForm';
import { useCustomerContext } from '../hooks/CustomerContext';
import { createEmptyCustomer } from '../models/Customer';
import { customerService } from '../services/customerService';
import styles from './AddCustomerPage.module.css';

export function AddCustomerPage() {
  const navigate = useNavigate();
  const { addCustomer } = useCustomerContext();
  const formRef = useRef<CustomerFormHandle>(null);
  const [isSaving, setIsSaving] = useState(false);

  const initialData = {
    ...createEmptyCustomer(),
    customerNumber: customerService.generateCustomerNumber(),
  };

  const handleSubmit = async (data: typeof initialData) => {
    setIsSaving(true);
    try {
      await addCustomer(data);
      navigate('/');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.headerRow}>
        <Text as="h1" size={700} weight="semibold" className={styles.heading}>
          New Customer
        </Text>
        <div className={styles.actions}>
          <Button appearance="subtle" size="medium" onClick={() => navigate('/')} disabled={isSaving}>
            Cancel
          </Button>
          <Button
            appearance="primary"
            size="medium"
            disabled={isSaving}
            icon={isSaving ? <Spinner size="tiny" appearance="inverted" /> : undefined}
            iconPosition="before"
            onClick={() => formRef.current?.submit()}
          >
            {isSaving ? 'Saving…' : 'Save'}
          </Button>
        </div>
      </div>

      <div className={styles.formWrapper}>
        <CustomerForm ref={formRef} initialData={initialData} isSaving={isSaving} onSubmit={handleSubmit} />
      </div>
    </div>
  );
}
