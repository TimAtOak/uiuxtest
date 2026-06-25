import { useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Button, Spinner, Text } from '@fluentui/react-components';
import { CustomerForm, type CustomerFormHandle } from '../components/CustomerForm';
import { StatusDisplay } from '../components/StatusDisplay';
import { useCustomerContext } from '../hooks/CustomerContext';
import styles from './EditCustomerPage.module.css';

export function EditCustomerPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getCustomer, updateCustomer } = useCustomerContext();
  const formRef = useRef<CustomerFormHandle>(null);
  const [isSaving, setIsSaving] = useState(false);

  const customer = id ? getCustomer(id) : undefined;

  if (!customer) {
    return (
      <div className={styles.page}>
        <Text as="p" size={400} className={styles.notFound}>
          Customer not found.
        </Text>
        <Button appearance="primary" onClick={() => navigate('/')}>
          Back to Customers
        </Button>
      </div>
    );
  }

  const { id: _id, ...formData } = customer;

  const handleSubmit = async (data: typeof formData) => {
    if (!id) return;
    setIsSaving(true);
    try {
      await updateCustomer(id, data);
      navigate('/');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <Text as="h1" size={700} weight="semibold" className={styles.title}>
            Edit Customer
          </Text>
        </div>
        <div className={styles.headerRight}>
          <StatusDisplay status={customer.status} />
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
            {isSaving ? 'Saving…' : 'Save Changes'}
          </Button>
        </div>
      </div>

      <div className={styles.formWrapper}>
        <CustomerForm ref={formRef} initialData={formData} isSaving={isSaving} onSubmit={handleSubmit} />
      </div>
    </div>
  );
}
