import {
  Button,
  Dialog,
  DialogActions,
  DialogBody,
  DialogContent,
  DialogSurface,
  DialogTitle,
  Text,
} from '@fluentui/react-components';
import type { Customer } from '../models/Customer';
import styles from './DeleteDialog.module.css';

interface DeleteDialogProps {
  customer: Customer | null;
  open: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function DeleteDialog({ customer, open, onConfirm, onCancel }: DeleteDialogProps) {
  if (!customer) return null;

  return (
    <Dialog open={open}>
      <DialogSurface className={styles.surface}>
        <DialogBody>
          <DialogTitle>Delete Customer?</DialogTitle>
          <DialogContent>
            <Text>
              Are you sure you want to delete{' '}
              <strong>
                {customer.firstName} {customer.lastName}
              </strong>
              ? This action cannot be undone.
            </Text>
          </DialogContent>
          <DialogActions>
            <Button appearance="secondary" onClick={onCancel}>
              Cancel
            </Button>
            <Button appearance="primary" className={styles.btnDelete} onClick={onConfirm}>
              Delete
            </Button>
          </DialogActions>
        </DialogBody>
      </DialogSurface>
    </Dialog>
  );
}
