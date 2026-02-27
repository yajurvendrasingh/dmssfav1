import { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Alert,
} from '@mui/material';
import { Add } from '@mui/icons-material';
import DataTable from '../../components/common/DataTable';
import { Role } from '../../types';

const RoleManagementPage = () => {
  const [roles, setRoles] = useState<Role[]>([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingRole, setEditingRole] = useState<Role | null>(null);
  const [formData, setFormData] = useState({ name: '', description: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // TODO: Replace with actual API call
    const mockRoles: Role[] = [
      {
        id: '1',
        name: 'Admin',
        description: 'Full system access',
        permissions: [],
        createdAt: new Date().toISOString(),
      },
      {
        id: '2',
        name: 'Sales User',
        description: 'Sales and order management',
        permissions: [],
        createdAt: new Date().toISOString(),
      },
    ];
    setRoles(mockRoles);
  }, []);

  const columns = [
    { id: 'name', label: 'Role Name', minWidth: 150 },
    { id: 'description', label: 'Description', minWidth: 200 },
    { id: 'createdAt', label: 'Created At', minWidth: 150, format: (value: string) => new Date(value).toLocaleDateString() },
  ];

  const handleOpenDialog = (role?: Role) => {
    if (role) {
      setEditingRole(role);
      setFormData({ name: role.name, description: role.description });
    } else {
      setEditingRole(null);
      setFormData({ name: '', description: '' });
    }
    setDialogOpen(true);
    setError('');
  };

  const handleCloseDialog = () => {
    setDialogOpen(false);
    setEditingRole(null);
    setFormData({ name: '', description: '' });
    setError('');
  };

  const handleSave = async () => {
    if (!formData.name) {
      setError('Role name is required');
      return;
    }

    setLoading(true);
    // TODO: Replace with actual API call
    setTimeout(() => {
      if (editingRole) {
        setRoles(roles.map((r) => (r.id === editingRole.id ? { ...r, ...formData } : r)));
      } else {
        const newRole: Role = {
          id: Date.now().toString(),
          ...formData,
          permissions: [],
          createdAt: new Date().toISOString(),
        };
        setRoles([...roles, newRole]);
      }
      setLoading(false);
      handleCloseDialog();
    }, 500);
  };

  const handleDelete = (role: Role) => {
    if (window.confirm(`Are you sure you want to delete role "${role.name}"?`)) {
      // TODO: Replace with actual API call
      setRoles(roles.filter((r) => r.id !== role.id));
    }
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold' }}>
          Role Management
        </Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => handleOpenDialog()}
          sx={{
            backgroundColor: '#007bff',
            textTransform: 'none',
            '&:hover': { backgroundColor: '#0056b3' },
          }}
        >
          Add Role
        </Button>
      </Box>

      <DataTable
        columns={columns}
        rows={roles}
        onEdit={(row) => handleOpenDialog(row as Role)}
        onDelete={(row) => handleDelete(row as Role)}
      />

      <Dialog open={dialogOpen} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
        <DialogTitle>{editingRole ? 'Edit Role' : 'Add Role'}</DialogTitle>
        <DialogContent>
          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}
          <TextField
            fullWidth
            label="Role Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            margin="normal"
            required
          />
          <TextField
            fullWidth
            label="Description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            margin="normal"
            multiline
            rows={3}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancel</Button>
          <Button onClick={handleSave} variant="contained" disabled={loading}>
            {loading ? 'Saving...' : 'Save'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default RoleManagementPage;

