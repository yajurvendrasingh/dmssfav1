import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Button,
  TextField,
  InputAdornment,
} from '@mui/material';
import { Add, Search } from '@mui/icons-material';
import DataTable from '../../components/common/DataTable';
import { User } from '../../types';

const UserListPage = () => {
  const navigate = useNavigate();
  const [users, setUsers] = useState<User[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  useEffect(() => {
    // TODO: Replace with actual API call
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
        createdAt: new Date().toISOString(),
        organizationId: 'org-1',
      },
    ];
    setUsers(mockUsers);
  }, []);

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.username.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const columns = [
    { id: 'name', label: 'Name', minWidth: 150 },
    { id: 'email', label: 'Email', minWidth: 200 },
    { id: 'mobile', label: 'Mobile', minWidth: 120 },
    { id: 'username', label: 'Username', minWidth: 120 },
    { id: 'role', label: 'Role', minWidth: 100 },
    { id: 'city', label: 'City', minWidth: 100 },
    {
      id: 'status',
      label: 'Status',
      minWidth: 100,
      format: (value: string) => (
        <span style={{ color: value === 'active' ? 'green' : 'red' }}>
          {value.toUpperCase()}
        </span>
      ),
    },
  ];

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Box>
          <Typography variant="h4" component="h1" sx={{ fontWeight: 700, mb: 0.5, letterSpacing: '-0.01em' }}>
            Users
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Manage and monitor all system users
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => navigate('/users/add')}
          size="large"
          sx={{
            px: 3,
            py: 1.5,
            fontWeight: 600,
          }}
        >
          Add User
        </Button>
      </Box>

      <Box sx={{ mb: 3 }}>
        <TextField
          placeholder="Search users by name, email, or username..."
          variant="outlined"
          size="medium"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search />
              </InputAdornment>
            ),
          }}
          sx={{
            width: '100%',
            maxWidth: 500,
            '& .MuiOutlinedInput-root': {
              bgcolor: 'background.paper',
            },
          }}
        />
      </Box>

      <DataTable
        columns={columns}
        rows={filteredUsers}
        onView={(row) => navigate(`/users/${row.id}`)}
        onEdit={(row) => navigate(`/users/${row.id}/edit`)}
        onDelete={(row) => {
          if (window.confirm(`Are you sure you want to delete ${row.name}?`)) {
            // TODO: API call to delete
            setUsers(users.filter((u) => u.id !== row.id));
          }
        }}
        page={page}
        rowsPerPage={rowsPerPage}
        onPageChange={setPage}
        onRowsPerPageChange={setRowsPerPage}
      />
    </Box>
  );
};

export default UserListPage;

