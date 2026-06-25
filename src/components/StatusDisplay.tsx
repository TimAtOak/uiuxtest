import { Badge } from '@fluentui/react-components';
import type { CustomerStatus } from '../models/Customer';

interface StatusDisplayProps {
  status: CustomerStatus;
}

export function StatusDisplay({ status }: StatusDisplayProps) {
  return (
    <Badge color={status === 'Active' ? 'success' : 'danger'} appearance="filled" size="medium">
      {status}
    </Badge>
  );
}
