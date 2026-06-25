import { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Badge, Button, Input, Text } from '@fluentui/react-components';
import { ChevronLeftRegular, ChevronRightRegular } from '@fluentui/react-icons';
import { CustomerTable } from '../components/CustomerTable';
import { DeleteDialog } from '../components/DeleteDialog';
import { useCustomerContext } from '../hooks/CustomerContext';
import type { Customer } from '../models/Customer';
import styles from './CustomerListPage.module.css';

const PAGE_SIZE = 20;

export function CustomerListPage() {
  const { customers, deleteCustomer } = useCustomerContext();
  const navigate = useNavigate();
  const [customerToDelete, setCustomerToDelete] = useState<Customer | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const filteredCustomers = useMemo(() => {
    if (!searchValue.trim()) return customers;
    const term = searchValue.toLowerCase();
    return customers.filter(
      (c) =>
        c.company.toLowerCase().includes(term) ||
        `${c.firstName} ${c.lastName}`.toLowerCase().includes(term) ||
        c.email.toLowerCase().includes(term) ||
        c.city.toLowerCase().includes(term) ||
        c.customerNumber.toLowerCase().includes(term),
    );
  }, [customers, searchValue]);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchValue]);

  const totalPages = Math.ceil(filteredCustomers.length / PAGE_SIZE);

  const paginatedCustomers = useMemo(
    () => filteredCustomers.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE),
    [filteredCustomers, currentPage],
  );

  const activeCount = filteredCustomers.filter((c) => c.status === 'Active').length;
  const inactiveCount = filteredCustomers.filter((c) => c.status === 'Inactive').length;

  const getPageNumbers = (): (number | '...')[] => {
    if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
    const pages: (number | '...')[] = [1];
    if (currentPage > 3) pages.push('...');
    for (let i = Math.max(2, currentPage - 1); i <= Math.min(totalPages - 1, currentPage + 1); i++) {
      pages.push(i);
    }
    if (currentPage < totalPages - 2) pages.push('...');
    pages.push(totalPages);
    return pages;
  };

  const handleDeleteClick = (customer: Customer) => {
    setCustomerToDelete(customer);
    setDialogOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (customerToDelete) await deleteCustomer(customerToDelete.id);
    setDialogOpen(false);
    setCustomerToDelete(null);
  };

  const handleCancelDelete = () => {
    setDialogOpen(false);
    setCustomerToDelete(null);
  };

  return (
    <div className={styles.page}>
      <div className={styles.headerRow}>
        <Text as="h1" size={700} weight="semibold" className={styles.heading}>
          Customers
        </Text>
        <Button appearance="primary" size="medium" onClick={() => navigate('/add')}>
          + Add Customer
        </Button>
      </div>

      <div className={styles.toolbarRow}>
        <Input
          placeholder="Search customers…"
          value={searchValue}
          onChange={(_e, data) => setSearchValue(data.value)}
          className={styles.searchBox}
        />
        <Badge color="success" appearance="filled">{activeCount} Active</Badge>
        <Badge color="danger" appearance="tint">{inactiveCount} Inactive</Badge>
        <Text size={200} className={styles.total}>{filteredCustomers.length} total</Text>
      </div>

      <CustomerTable customers={paginatedCustomers} onDelete={handleDeleteClick} />

      {totalPages > 1 && (
        <div className={styles.pagination}>
          <Button
            appearance="subtle"
            size="small"
            icon={<ChevronLeftRegular />}
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => p - 1)}
          />
          {getPageNumbers().map((page, i) =>
            page === '...' ? (
              <Text key={`ellipsis-${i}`} size={300} className={styles.ellipsis}>
                …
              </Text>
            ) : (
              <Button
                key={page}
                appearance={page === currentPage ? 'primary' : 'subtle'}
                size="small"
                onClick={() => setCurrentPage(page)}
                className={styles.pageBtn}
              >
                {page}
              </Button>
            ),
          )}
          <Button
            appearance="subtle"
            size="small"
            icon={<ChevronRightRegular />}
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((p) => p + 1)}
          />
        </div>
      )}

      <DeleteDialog
        customer={customerToDelete}
        open={dialogOpen}
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
      />
    </div>
  );
}
