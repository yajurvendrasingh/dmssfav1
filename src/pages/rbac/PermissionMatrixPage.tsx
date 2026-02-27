import { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Checkbox,
  TextField,
  MenuItem,
  Button,
  Alert,
} from '@mui/material';
import { Save } from '@mui/icons-material';
import { Role, Permission } from '../../types';

const PermissionMatrixPage = () => {
  const [roles, setRoles] = useState<Role[]>([]);
  const [selectedRole, setSelectedRole] = useState<string>('');
  const [permissions, setPermissions] = useState<{ [key: string]: Permission }>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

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

  useEffect(() => {
    if (selectedRole) {
      const role = roles.find((r) => r.id === selectedRole);
      if (role) {
        const permsMap: { [key: string]: Permission } = {};
        role.permissions.forEach((perm) => {
          permsMap[`${perm.module}-${perm.section}`] = perm;
        });
        setPermissions(permsMap);
      }
    }
  }, [selectedRole, roles]);

  const modules = [
    { name: 'Transactions', sections: ['Primary Sale', 'Intermediary Sale', 'Secondary Sale'] },
    { name: 'Returns', sections: ['Primary Return', 'Intermediary Return', 'Secondary Return'] },
    { name: 'Orders', sections: ['Place Order', 'Approve Order', 'View Orders'] },
    { name: 'Inventory', sections: ['View Stock', 'Stock Movement', 'Stock Transfer'] },
    { name: 'Target', sections: ['Create Target', 'View Target'] },
    { name: 'Scheme', sections: ['Create Scheme', 'View Scheme'] },
    { name: 'Reports', sections: ['Sales Report', 'Stock Report', 'Order Report'] },
    { name: 'Users', sections: ['Add User', 'Edit User', 'Delete User'] },
  ];

  const handlePermissionChange = (module: string, section: string, permission: 'view' | 'add' | 'edit' | 'delete', checked: boolean) => {
    const key = `${module}-${section}`;
    setPermissions({
      ...permissions,
      [key]: {
        ...permissions[key],
        module,
        section,
        view: permission === 'view' ? checked : permissions[key]?.view || false,
        add: permission === 'add' ? checked : permissions[key]?.add || false,
        edit: permission === 'edit' ? checked : permissions[key]?.edit || false,
        delete: permission === 'delete' ? checked : permissions[key]?.delete || false,
      },
    });
  };

  const handleSave = async () => {
    if (!selectedRole) {
      alert('Please select a role');
      return;
    }

    setLoading(true);
    // TODO: Replace with actual API call
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    }, 1000);
  };

  return (
    <Box>
      <Typography variant="h4" component="h1" sx={{ mb: 3, fontWeight: 'bold' }}>
        Permission Matrix
      </Typography>

      <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', mb: 2 }}>
          <TextField
            select
            label="Select Role"
            value={selectedRole}
            onChange={(e) => setSelectedRole(e.target.value)}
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
            onClick={handleSave}
            disabled={!selectedRole || loading}
            sx={{
              backgroundColor: '#007bff',
              textTransform: 'none',
              '&:hover': { backgroundColor: '#0056b3' },
            }}
          >
            {loading ? 'Saving...' : 'Save Permissions'}
          </Button>
        </Box>

        {success && (
          <Alert severity="success" sx={{ mb: 2 }}>
            Permissions saved successfully!
          </Alert>
        )}
      </Paper>

      {selectedRole && (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Module</TableCell>
                <TableCell>Section</TableCell>
                <TableCell align="center">View</TableCell>
                <TableCell align="center">Add</TableCell>
                <TableCell align="center">Edit</TableCell>
                <TableCell align="center">Delete</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {modules.map((module) =>
                module.sections.map((section) => {
                  const key = `${module.name}-${section}`;
                  const perm = permissions[key] || {
                    module: module.name,
                    section,
                    view: false,
                    add: false,
                    edit: false,
                    delete: false,
                  };
                  return (
                    <TableRow key={key}>
                      <TableCell>{module.name}</TableCell>
                      <TableCell>{section}</TableCell>
                      <TableCell align="center">
                        <Checkbox
                          checked={perm.view}
                          onChange={(e) => handlePermissionChange(module.name, section, 'view', e.target.checked)}
                        />
                      </TableCell>
                      <TableCell align="center">
                        <Checkbox
                          checked={perm.add}
                          onChange={(e) => handlePermissionChange(module.name, section, 'add', e.target.checked)}
                        />
                      </TableCell>
                      <TableCell align="center">
                        <Checkbox
                          checked={perm.edit}
                          onChange={(e) => handlePermissionChange(module.name, section, 'edit', e.target.checked)}
                        />
                      </TableCell>
                      <TableCell align="center">
                        <Checkbox
                          checked={perm.delete}
                          onChange={(e) => handlePermissionChange(module.name, section, 'delete', e.target.checked)}
                        />
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Box>
  );
};

export default PermissionMatrixPage;

