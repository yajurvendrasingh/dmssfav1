import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Box, Typography, Tabs, Tab } from '@mui/material';
import MobileSettingsPage from './MobileSettingsPage';
import WebSettingsPage from './WebSettingsPage';
import ApplicationConfigPage from './ApplicationConfigPage';

const ApplicationSettingsPage = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Map URL paths to tab indices
  const tabMap: { [key: string]: number } = {
    'mobile': 0,
    'web': 1,
    'config': 2,
  };

  // Get initial tab from URL or default to first tab
  const getInitialTab = () => {
    const pathSegments = location.pathname.split('/');
    const lastSegment = pathSegments[pathSegments.length - 1];
    if (lastSegment && tabMap[lastSegment] !== undefined) {
      return tabMap[lastSegment];
    }
    return 0;
  };

  const [tabValue, setTabValue] = useState(getInitialTab());

  // Update tab when URL changes
  useEffect(() => {
    const newTab = getInitialTab();
    setTabValue(newTab);
  }, [location.pathname]);

  const handleTabChange = (_event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
    const tabNames = ['mobile', 'web', 'config'];
    navigate(`/settings/application/${tabNames[newValue]}`);
  };

  return (
    <Box>
      {/* Compact Page Header */}
      <Box sx={{ mb: 2, pt: 1 }}>
        <Typography variant="h5" component="h1" sx={{ fontWeight: 700, mb: 0.25, letterSpacing: '-0.01em', fontSize: '1.25rem' }}>
          Application Settings
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.875rem' }}>
          Configure mobile, web, and application settings
        </Typography>
      </Box>

      {/* Tabs - Standalone, not in card */}
      <Tabs
        value={tabValue}
        onChange={handleTabChange}
        variant="scrollable"
        scrollButtons="auto"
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
        <Tab label="Mobile" />
        <Tab label="Web" />
        <Tab label="Application Configuration" />
      </Tabs>

      {/* Content Area */}
      <Box>
        {tabValue === 0 && <MobileSettingsPage />}
        {tabValue === 1 && <WebSettingsPage />}
        {tabValue === 2 && <ApplicationConfigPage />}
      </Box>
    </Box>
  );
};

export default ApplicationSettingsPage;
