import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { Organization } from '../types';

interface TenantContextType {
  currentOrganization: Organization | null;
  setCurrentOrganization: (org: Organization | null) => void;
  switchOrganization: (orgId: string) => void;
  isSuperAdmin: boolean;
  isLoading: boolean;
}

const TenantContext = createContext<TenantContextType | undefined>(undefined);

export const TenantProvider = ({ children }: { children: ReactNode }) => {
  const [currentOrganization, setCurrentOrganizationState] = useState<Organization | null>(() => {
    // Load from localStorage on mount
    const stored = localStorage.getItem('currentOrganization');
    return stored ? JSON.parse(stored) : null;
  });
  const [isLoading, setIsLoading] = useState(false);

  // Save to localStorage whenever organization changes
  useEffect(() => {
    if (currentOrganization) {
      localStorage.setItem('currentOrganization', JSON.stringify(currentOrganization));
    } else {
      localStorage.removeItem('currentOrganization');
    }
  }, [currentOrganization]);

  const setCurrentOrganization = (org: Organization | null) => {
    setCurrentOrganizationState(org);
  };

  const switchOrganization = async (orgId: string) => {
    setIsLoading(true);
    try {
      // TODO: Replace with actual API call
      // const org = await api.get(`/organizations/${orgId}`);
      // For now, we'll need to fetch from the organizations list
      // This should be implemented when we have the API
      console.log('Switching to organization:', orgId);
      setIsLoading(false);
    } catch (error) {
      console.error('Failed to switch organization:', error);
      setIsLoading(false);
    }
  };

  // Check if user is super admin (has clientId or can access multiple organizations)
  const isSuperAdmin = false; // TODO: Determine from user context

  return (
    <TenantContext.Provider
      value={{
        currentOrganization,
        setCurrentOrganization,
        switchOrganization,
        isSuperAdmin,
        isLoading,
      }}
    >
      {children}
    </TenantContext.Provider>
  );
};

export const useTenant = () => {
  const context = useContext(TenantContext);
  if (context === undefined) {
    throw new Error('useTenant must be used within a TenantProvider');
  }
  return context;
};

