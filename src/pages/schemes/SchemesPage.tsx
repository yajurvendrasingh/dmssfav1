import { useState } from 'react';
import {
  Box,
  Typography,
  Tabs,
  Tab,
} from '@mui/material';
import { Add, Visibility } from '@mui/icons-material';
import CreateSchemePage from './CreateSchemePage';
import ViewSchemesPage from './ViewSchemesPage';

const SchemesPage = () => {
  const [tabValue, setTabValue] = useState(0);

  return (
    <Box>
      {/* Compact Page Header */}
      <Box sx={{ mb: 2, pt: 1 }}>
        <Typography variant="h5" component="h1" sx={{ fontWeight: 700, mb: 0.25, letterSpacing: '-0.01em', fontSize: '1.25rem' }}>
          Schemes
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.875rem' }}>
          Manage schemes and promotions
        </Typography>
      </Box>

      {/* Tabs - Standalone, not in card */}
      <Tabs
        value={tabValue}
        onChange={(_e, newValue) => setTabValue(newValue)}
        sx={{
          borderBottom: 1,
          borderColor: '#e9ecef',
          mb: 2,
          '& .MuiTab-root': {
            textTransform: 'none',
            fontWeight: 600,
            color: '#8392ab',
            minHeight: 48,
            py: 1.5,
            '&.Mui-selected': {
              color: '#5e72e4',
            },
          },
          '& .MuiTabs-indicator': {
            backgroundColor: '#5e72e4',
          },
        }}
      >
        <Tab
          icon={<Add />}
          iconPosition="start"
          label="Create Scheme"
        />
        <Tab
          icon={<Visibility />}
          iconPosition="start"
          label="View Scheme"
        />
      </Tabs>

      {/* Content Area */}
      <Box>
        {tabValue === 0 && <CreateSchemePage />}
        {tabValue === 1 && <ViewSchemesPage />}
      </Box>
    </Box>
  );
};

export default SchemesPage;

