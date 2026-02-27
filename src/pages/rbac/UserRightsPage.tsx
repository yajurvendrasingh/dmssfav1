import { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  TextField,
  MenuItem,
  Paper,
  Button,
  Alert,
} from '@mui/material';
import { Save } from '@mui/icons-material';
import PermissionMatrixPage from './PermissionMatrixPage';
import { User, Role } from '../../types';

const UserRightsPage = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [roles, setRoles] = useState<Role[]>([]);
  const [selectedUserId, setSelectedUserId] = useState<string>('');
  const [selectedRoleId, setSelectedRoleId] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    // TODO: Replace with actual API calls
    const mockUsers: User[] = [
      {
        id: '1',
        name: 'John Doe',
        email: 'john@example.com',
        mobile: '1234567890',
        username: 'johndoe',
        role: 'admin',
        country: 'India',
        state: 'Maharashtra',
        city: 'Mumbai',
        area: 'Andheri',
        status: 'active',
        organizationId: 'org-1',
        createdAt: new Date().toISOString(),
      },
    ];
    setUsers(mockUsers);

    const mockRoles: Role[] = [
      {
        id: '1',
        name: 'Admin',
        description: 'Full system access',
        permissions: [],
        createdAt: new Date().toISOString(),
      },
    ];
    setRoles(mockRoles);
  }, []);

  const handleAssignRole = async () => {
    if (!selectedUserId || !selectedRoleId) {
      alert('Please select both user and role');
      return;
    }

    setLoading(true);
    // TODO: Replace with actual API call
    setTimeout(() => {
      setUsers(users.map((u) => (u.id === selectedUserId ? { ...u, role: selectedRoleId } : u)));
      setLoading(false);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    }, 1000);
  };

  return (
    <Box>
      <Typography variant="h4" component="h1" sx={{ mb: 3, fontWeight: 'bold' }}>
        User Rights Management
      </Typography>

      <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
        {success && (
          <Alert severity="success" sx={{ mb: 2 }}>
            Role assigned successfully!
          </Alert>
        )}

        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', flexWrap: 'wrap' }}>
          <TextField
            select
            label="Select User"
            value={selectedUserId}
            onChange={(e) => setSelectedUserId(e.target.value)}
            sx={{ minWidth: 200 }}
          >
            {users.map((user) => (
              <MenuItem key={user.id} value={user.id}>
                {user.name} ({user.email})
              </MenuItem>
            ))}
          </TextField>

          <TextField
            select
            label="Select Role"
            value={selectedRoleId}
            onChange={(e) => setSelectedRoleId(e.target.value)}
            sx={{ minWidth: 200 }}
          >
            {roles.map((role) => (
              <MenuItem key={role.id} value={role.id}>
                {role.name}
              </MenuItem>
            ))}
          </TextField>

          <Button
            variant="contained"
            startIcon={<Save />}
            onClick={handleAssignRole}
            disabled={!selectedUserId || !selectedRoleId || loading}
            sx={{
              backgroundColor: '#007bff',
              textTransform: 'none',
              '&:hover': { backgroundColor: '#0056b3' },
            }}
          >
            {loading ? 'Assigning...' : 'Assign Role'}
          </Button>
        </Box>
      </Paper>

      <Typography variant="h5" component="h2" sx={{ mb: 2, fontWeight: 'medium' }}>
        Permission Matrix
      </Typography>
      <PermissionMatrixPage />
    </Box>
  );
};

export default UserRightsPage;

