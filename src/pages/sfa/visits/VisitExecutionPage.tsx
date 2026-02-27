import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  TextField,
  MenuItem,
  Grid,
  Chip,
} from '@mui/material';
import { LocationOn, CheckCircle, RadioButtonUnchecked, Logout } from '@mui/icons-material';

const VisitExecutionPage = () => {
  const navigate = useNavigate();
  const [selectedRetailer, setSelectedRetailer] = useState('');

  const visits = [
    {
      id: '1',
      retailer: 'Retailer ABC',
      address: '123 Main St, City',
      plannedTime: '10:00 AM',
      status: 'pending',
      purpose: 'Sales Call',
    },
    {
      id: '2',
      retailer: 'Retailer XYZ',
      address: '456 Park Ave, City',
      plannedTime: '2:00 PM',
      status: 'in-progress',
      purpose: 'Follow-up',
    },
    {
      id: '3',
      retailer: 'Retailer DEF',
      address: '789 Oak St, City',
      plannedTime: '4:00 PM',
      status: 'completed',
      purpose: 'Product Demo',
    },
    {
      id: '4',
      retailer: 'Premium Electronics',
      address: '321 Commerce Rd, City',
      plannedTime: '11:00 AM',
      status: 'pending',
      purpose: 'Price Negotiation',
    },
    {
      id: '5',
      retailer: 'Global Distributors',
      address: '654 Business Park, City',
      plannedTime: '1:00 PM',
      status: 'pending',
      purpose: 'Order Collection',
    },
    {
      id: '6',
      retailer: 'Metro Retail Chain',
      address: '987 Market St, City',
      plannedTime: '3:00 PM',
      status: 'completed',
      purpose: 'Product Launch',
    },
    {
      id: '7',
      retailer: 'City Mart',
      address: '147 Shopping Mall, City',
      plannedTime: '9:30 AM',
      status: 'completed',
      purpose: 'Sales Call',
    },
    {
      id: '8',
      retailer: 'Super Value Stores',
      address: '258 Trade Center, City',
      plannedTime: '12:00 PM',
      status: 'in-progress',
      purpose: 'Follow-up',
    },
    {
      id: '9',
      retailer: 'Prime Wholesale',
      address: '369 Industrial Area, City',
      plannedTime: '5:00 PM',
      status: 'pending',
      purpose: 'Product Demo',
    },
    {
      id: '10',
      retailer: 'Elite Trading Co.',
      address: '741 Commercial Hub, City',
      plannedTime: '10:30 AM',
      status: 'completed',
      purpose: 'Sales Call',
    },
  ];

  return (
    <Box>
      <Box sx={{ mb: 2, pt: 1 }}>
        <Typography variant="h5" component="h1" sx={{ fontWeight: 700, mb: 0.25, letterSpacing: '-0.01em', fontSize: '1.25rem' }}>
          Visit Execution
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.875rem' }}>
          Check in and check out for planned visits
        </Typography>
      </Box>

      <Card
        elevation={0}
        sx={{
          border: '1px solid',
          borderColor: 'divider',
          borderRadius: 1,
          mb: 1.5,
          backgroundColor: '#ffffff',
          boxShadow: '0 0.25rem 0.375rem -0.0625rem rgba(0, 0, 0, 0.1), 0 0.125rem 0.25rem -0.0625rem rgba(0, 0, 0, 0.06)',
        }}
      >
        <CardContent sx={{ p: 2.5 }}>
          <Box sx={{ mb: 3 }}>
            <TextField
              fullWidth
              select
              label="Select Retailer"
              value={selectedRetailer}
              onChange={(e) => setSelectedRetailer(e.target.value)}
              size="small"
              sx={{ mb: 2 }}
            >
              <MenuItem value="">All Retailers</MenuItem>
              <MenuItem value="retailer1">Retailer ABC</MenuItem>
              <MenuItem value="retailer2">Retailer XYZ</MenuItem>
            </TextField>
          </Box>

          <Grid container spacing={2}>
            {visits.map((visit) => (
              <Grid item xs={12} key={visit.id}>
                <Card
                  elevation={0}
                  sx={{
                    border: '1px solid',
                    borderColor: 'divider',
                    borderRadius: 1,
                    p: 2,
                    backgroundColor: '#ffffff',
                  }}
                >
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 2 }}>
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 600, color: '#344767', mb: 0.5 }}>
                        {visit.retailer}
                      </Typography>
                      <Typography variant="body2" sx={{ color: '#8392ab', mb: 1 }}>
                        <LocationOn sx={{ fontSize: 16, verticalAlign: 'middle', mr: 0.5 }} />
                        {visit.address}
                      </Typography>
                      <Typography variant="body2" sx={{ color: '#8392ab' }}>
                        Planned: {visit.plannedTime} | Purpose: {visit.purpose}
                      </Typography>
                    </Box>
                    <Chip
                      label={
                        visit.status === 'completed' ? 'Completed' :
                        visit.status === 'in-progress' ? 'In Progress' :
                        'Pending'
                      }
                      color={
                        visit.status === 'completed' ? 'success' :
                        visit.status === 'in-progress' ? 'info' :
                        'warning'
                      }
                      size="small"
                    />
                  </Box>
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    {visit.status === 'pending' && (
                      <Button
                        variant="contained"
                        size="small"
                        startIcon={<RadioButtonUnchecked />}
                        onClick={() => navigate(`/sfa/visits/check-in/${visit.id}?retailer=${visit.retailer}`)}
                        sx={{
                          bgcolor: '#5e72e4',
                          '&:hover': { bgcolor: '#4c63d2' },
                          textTransform: 'none',
                        }}
                      >
                        Check In
                      </Button>
                    )}
                    {visit.status === 'in-progress' && (
                      <Button
                        variant="contained"
                        size="small"
                        startIcon={<Logout />}
                        onClick={() => navigate(`/sfa/visits/check-out/${visit.id}?retailer=${visit.retailer}`)}
                        sx={{
                          bgcolor: '#fb6340',
                          '&:hover': { bgcolor: '#e8552e' },
                          textTransform: 'none',
                        }}
                      >
                        Check Out
                      </Button>
                    )}
                    {visit.status === 'completed' && (
                      <Button
                        variant="outlined"
                        size="small"
                        startIcon={<CheckCircle />}
                        onClick={() => navigate(`/sfa/visits/history`)}
                        sx={{ textTransform: 'none' }}
                      >
                        View Details
                      </Button>
                    )}
                  </Box>
                </Card>
              </Grid>
            ))}
          </Grid>
        </CardContent>
      </Card>
    </Box>
  );
};

export default VisitExecutionPage;

