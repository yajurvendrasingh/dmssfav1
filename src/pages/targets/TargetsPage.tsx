import { useState } from 'react';
import {
  Box,
  Typography,
  Tabs,
  Tab,
} from '@mui/material';
import { Add, Visibility } from '@mui/icons-material';
import CreateTargetPage from './CreateTargetPage';
import ViewTargetsPage from './ViewTargetsPage';

const TargetsPage = () => {
  const [tabValue, setTabValue] = useState(0);

  return (
    <Box>
      {/* Compact Page Header */}
      <Box sx={{ mb: 2, pt: 1 }}>
        <Typography variant="h5" component="h1" sx={{ fontWeight: 700, mb: 0.25, letterSpacing: '-0.01em', fontSize: '1.25rem' }}>
          Targets
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.875rem' }}>
          Manage targets and track achievements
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
          label="Create Target"
        />
        <Tab
          icon={<Visibility />}
          iconPosition="start"
          label="View Target"
        />
      </Tabs>

      {/* Content Area */}
      <Box>
        {tabValue === 0 && <CreateTargetPage />}
        {tabValue === 1 && <ViewTargetsPage />}
      </Box>
    </Box>
  );
};

export default TargetsPage;

