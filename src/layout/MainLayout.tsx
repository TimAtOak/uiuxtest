import { useNavigate } from 'react-router-dom';
import {
  Text,
  Toolbar,
  ToolbarButton,
} from '@fluentui/react-components';
import { CustomerProvider } from '../hooks/CustomerContext';
import styles from './MainLayout.module.css';

interface MainLayoutProps {
  children: React.ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  const navigate = useNavigate();

  return (
    <CustomerProvider>
      <div className={styles.wrapper}>
        <header className={styles.header}>
          <button className={styles.brand} onClick={() => navigate('/')}>
            <Text size={500} weight="semibold" className={styles.brandText}>
              Customer Manager
            </Text>
          </button>

          <Toolbar aria-label="Main navigation" className={styles.nav}>
            <ToolbarButton appearance="subtle" onClick={() => navigate('/')}>
              Customers
            </ToolbarButton>
          </Toolbar>
        </header>

        <main className={styles.main}>{children}</main>

        <footer className={styles.footer}>
          <Text size={200} className={styles.footerText}>
            © 2026 Customer Manager
          </Text>
        </footer>
      </div>
    </CustomerProvider>
  );
}
