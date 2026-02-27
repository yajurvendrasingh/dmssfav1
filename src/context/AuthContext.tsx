import { createContext, useContext, useState, ReactNode } from 'react';
import { User, Organization } from '../types';

interface AuthContextType {
  user: User | null;
  organization: Organization | null; // SaaS: Current organization context
  isAuthenticated: boolean;
  isSuperAdmin: boolean; // SaaS: Super admin flag
  login: (email: string, password: string, organizationId?: string) => Promise<void>;
  logout: () => void;
  updateUser: (user: User) => void;
  setOrganization: (org: Organization | null) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(() => {
    // Check localStorage for existing session
    const storedUser = localStorage.getItem('user');
    return storedUser ? JSON.parse(storedUser) : null;
  });

  const [organization, setOrganizationState] = useState<Organization | null>(() => {
    // Check localStorage for existing organization
    const storedOrg = localStorage.getItem('currentOrganization');
    return storedOrg ? JSON.parse(storedOrg) : null;
  });

  // SaaS: Determine if user is super admin (has clientId or can access multiple orgs)
  const isSuperAdmin = user?.clientId !== undefined && user.clientId !== null;

  const login = async (email: string, _password: string, organizationId?: string) => {
    // TODO: Replace with actual API call
    // For now, mock login
    const mockUser: User = {
      id: '1',
      organizationId: organizationId || 'org-1', // SaaS: Default org if not provided
      name: 'Admin User',
      email,
      mobile: '1234567890',
      username: email.split('@')[0] || 'admin',
      role: 'admin',
      country: 'India',
      state: 'Maharashtra',
      city: 'Mumbai',
      area: 'Andheri',
      status: 'active',
      createdAt: new Date().toISOString(),
    };
    
    // SaaS: Mock organization data (should come from API)
    const mockOrganization: Organization = {
      id: organizationId || 'org-1',
      name: 'Demo Organization',
      code: 'DEMO',
      email: 'org@example.com',
      mobile: '1234567890',
      subscriptionPlan: {
        id: 'plan-1',
        name: 'Enterprise',
        maxUsers: 100,
        modules: ['all'],
        startDate: new Date().toISOString(),
        endDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString(), // 1 year from now
        status: 'active',
      },
      settings: {
        timezone: 'Asia/Kolkata',
        currency: 'INR',
        dateFormat: 'DD/MM/YYYY',
        language: 'en',
        features: ['all'],
      },
      status: 'active',
      totalUsers: 10,
      activeUsers: 8,
      createdAt: new Date().toISOString(),
    };
    
    setUser(mockUser);
    setOrganizationState(mockOrganization);
    localStorage.setItem('user', JSON.stringify(mockUser));
    localStorage.setItem('currentOrganization', JSON.stringify(mockOrganization));
    localStorage.setItem('token', 'mock-token');
  };

  const logout = () => {
    setUser(null);
    setOrganizationState(null);
    localStorage.removeItem('user');
    localStorage.removeItem('currentOrganization');
    localStorage.removeItem('token');
  };

  const updateUser = (updatedUser: User) => {
    setUser(updatedUser);
    localStorage.setItem('user', JSON.stringify(updatedUser));
  };

  const setOrganization = (org: Organization | null) => {
    setOrganizationState(org);
    if (org) {
      localStorage.setItem('currentOrganization', JSON.stringify(org));
    } else {
      localStorage.removeItem('currentOrganization');
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        organization,
        isAuthenticated: !!user,
        isSuperAdmin,
        login,
        logout,
        updateUser,
        setOrganization,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

