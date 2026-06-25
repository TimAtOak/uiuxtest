import { useNavigate } from 'react-router-dom';
import {
  Badge,
  Button,
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableHeaderCell,
  TableRow,
  Text,
  Tooltip,
} from '@fluentui/react-components';
import { EditRegular, DeleteRegular } from '@fluentui/react-icons';
import type { Customer } from '../models/Customer';
import styles from './CustomerTable.module.css';

interface CustomerTableProps {
  customers: Customer[];
  onDelete: (customer: Customer) => void;
}

export function CustomerTable({ customers, onDelete }: CustomerTableProps) {
  const navigate = useNavigate();

  if (customers.length === 0) {
    return (
      <div className={styles.empty}>
        <Text size={300} style={{ color: '#666' }}>
          No customers found. Add one to get started.
        </Text>
      </div>
    );
  }

  return (
    <div className={styles.tableWrapper}>
      <Table className={styles.table} aria-label="Customer list">
        <TableHeader>
          <TableRow className={styles.headerRow}>
            <TableHeaderCell className={styles.colNumber}>Nr.</TableHeaderCell>
            <TableHeaderCell className={styles.colCompany}>Company</TableHeaderCell>
            <TableHeaderCell className={styles.colName}>Name</TableHeaderCell>
            <TableHeaderCell className={styles.colEmail}>Email</TableHeaderCell>
            <TableHeaderCell className={styles.colPhone}>Phone</TableHeaderCell>
            <TableHeaderCell className={styles.colCity}>City</TableHeaderCell>
            <TableHeaderCell className={styles.colCountry}>Country</TableHeaderCell>
            <TableHeaderCell className={styles.colStatus}>Status</TableHeaderCell>
            <TableHeaderCell className={styles.colActions}>Actions</TableHeaderCell>
          </TableRow>
        </TableHeader>
        <TableBody>
          {customers.map((customer) => (
            <TableRow key={customer.id} className={styles.row}>
              <TableCell className={styles.cellNumber}>{customer.customerNumber}</TableCell>
              <TableCell>{customer.company}</TableCell>
              <TableCell>
                {customer.firstName} {customer.lastName}
              </TableCell>
              <TableCell className={styles.cellEmail}>{customer.email}</TableCell>
              <TableCell>{customer.phone}</TableCell>
              <TableCell>{customer.city}</TableCell>
              <TableCell>{customer.country}</TableCell>
              <TableCell>
                <Badge
                  color={customer.status === 'Active' ? 'success' : 'danger'}
                  appearance="filled"
                  size="medium"
                >
                  {customer.status}
                </Badge>
              </TableCell>
              <TableCell>
                <div className={styles.cellActions}>
                  <Tooltip content="Edit customer" relationship="label">
                    <Button
                      size="small"
                      appearance="subtle"
                      icon={<EditRegular />}
                      onClick={() => navigate(`/edit/${customer.id}`)}
                    />
                  </Tooltip>
                  <Tooltip content="Delete customer" relationship="label">
                    <Button
                      size="small"
                      appearance="subtle"
                      icon={<DeleteRegular />}
                      className={styles.deleteBtn}
                      onClick={() => onDelete(customer)}
                    />
                  </Tooltip>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
