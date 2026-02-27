import { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Button,
  TextField,
  InputAdornment,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Grid,
} from '@mui/material';
import { Add, Search } from '@mui/icons-material';
import DataTable from '../../components/common/DataTable';
import { Client } from '../../types';

const ClientsPage = () => {
  const [clients, setClients] = useState<Client[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // TODO: Replace with actual API call
    const mockClients: Client[] = [
      {
        id: '1',
        name: 'Client Corp',
        email: 'client@example.com',
        mobile: '1234567890',
        status: 'active',
        subscriptionPlan: {
          id: '1',
          name: 'Enterprise',
          maxUsers: 100,
          modules: ['all'],
          startDate: '2024-01-01',
          endDate: '2024-12-31',
          status: 'active',
        },
        totalUsers: 50,
        activeUsers: 45,
        createdAt: new Date().toISOString(),
      },
    ];
    setClients(mockClients);
  }, []);

  const columns = [
    { id: 'name', label: 'Client Name', minWidth: 150 },
    { id: 'email', label: 'Email', minWidth: 200 },
    { id: 'mobile', label: 'Mobile', minWidth: 120 },
    {
      id: 'status',
      label: 'Status',
      minWidth: 100,
      format: (value: string) => (
        <Chip
          label={value}
          color={value === 'active' ? 'success' : value === 'suspended' ? 'warning' : 'default'}
          size="small"
        />
      ),
    },
    { id: 'subscriptionPlan', label: 'Plan', minWidth: 120, format: (value: any) => value?.name || 'N/A' },
    { id: 'activeUsers', label: 'Active Users', minWidth: 120, format: (value: number, row: Client) => `${value}/${row.totalUsers}` },
  ];

  const filteredClients = clients.filter(
    (client) =>
      client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleOpenDialog = (client?: Client) => {
    if (client) {
      setSelectedClient(client);
      setFormData({ name: client.name, email: client.email, mobile: client.mobile });
    } else {
      setSelectedClient(null);
      setFormData({ name: '', email: '', mobile: '' });
    }
    setDialogOpen(true);
  };

  const handleSave = async () => {
    setLoading(true);
    // TODO: Replace with actual API call
    setTimeout(() => {
      if (selectedClient) {
        setClients(clients.map((c) => (c.id === selectedClient.id ? { ...c, ...formData } : c)));
      } else {
        const newClient: Client = {
          id: Date.now().toString(),
          ...formData,
          status: 'active',
          subscriptionPlan: {
            id: '1',
            name: 'Basic',
            maxUsers: 10,
            modules: [],
            startDate: new Date().toISOString(),
            endDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString(),
            status: 'active',
          },
          totalUsers: 0,
          activeUsers: 0,
          createdAt: new Date().toISOString(),
        };
        setClients([...clients, newClient]);
      }
      setLoading(false);
      setDialogOpen(false);
    }, 1000);
  };

  const handleToggleStatus = (client: Client) => {
    const newStatus = client.status === 'active' ? 'suspended' : 'active';
    // TODO: Replace with actual API call
    setClients(clients.map((c) => (c.id === client.id ? { ...c, status: newStatus } : c)));
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold' }}>
          Client Management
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
          Add Client
        </Button>
      </Box>

      <Box sx={{ mb: 2 }}>
        <TextField
          placeholder="Search clients..."
          variant="outlined"
          size="small"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search />
              </InputAdornment>
            ),
          }}
          sx={{ width: '100%', maxWidth: 400 }}
        />
      </Box>

      <DataTable
        columns={columns}
        rows={filteredClients}
        onView={(row) => {
          setSelectedClient(row as Client);
          setViewDialogOpen(true);
        }}
        onEdit={(row) => handleOpenDialog(row as Client)}
      />

      {/* Create/Edit Dialog */}
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>{selectedClient ? 'Edit Client' : 'Add Client'}</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Client Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Mobile"
                value={formData.mobile}
                onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                required
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleSave} variant="contained" disabled={loading}>
            {loading ? 'Saving...' : 'Save'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* View Dialog */}
      <Dialog open={viewDialogOpen} onClose={() => setViewDialogOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>Client Details</DialogTitle>
        <DialogContent>
          {selectedClient && (
            <Grid container spacing={2} sx={{ mt: 1 }}>
              <Grid item xs={12} sm={6}>
                <Typography variant="body2" color="text.secondary">Client Name</Typography>
                <Typography variant="body1">{selectedClient.name}</Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="body2" color="text.secondary">Email</Typography>
                <Typography variant="body1">{selectedClient.email}</Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="body2" color="text.secondary">Mobile</Typography>
                <Typography variant="body1">{selectedClient.mobile}</Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="body2" color="text.secondary">Status</Typography>
                <Chip
                  label={selectedClient.status}
                  color={selectedClient.status === 'active' ? 'success' : 'warning'}
                  size="small"
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="body2" color="text.secondary">Subscription Plan</Typography>
                <Typography variant="body1">{selectedClient.subscriptionPlan.name}</Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="body2" color="text.secondary">Users</Typography>
                <Typography variant="body1">
                  {selectedClient.activeUsers} / {selectedClient.totalUsers}
                </Typography>
              </Grid>
              <Grid item xs={12}>
                <Button
                  variant={selectedClient.status === 'active' ? 'outlined' : 'contained'}
                  color={selectedClient.status === 'active' ? 'warning' : 'success'}
                  onClick={() => {
                    handleToggleStatus(selectedClient);
                    setViewDialogOpen(false);
                  }}
                  sx={{ mt: 2 }}
                >
                  {selectedClient.status === 'active' ? 'Suspend Client' : 'Activate Client'}
                </Button>
              </Grid>
            </Grid>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setViewDialogOpen(false)}>Close</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default ClientsPage;

