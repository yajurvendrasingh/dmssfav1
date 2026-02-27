import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Box, Typography, Tabs, Tab } from '@mui/material';
import LocationPage from './LocationPage';
import UserPage from './UserPage';
import MappingUploadPage from './MappingUploadPage';
import EntityPage from './EntityPage';

const PeopleSettingsPage = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Map URL paths to tab indices
  const tabMap: { [key: string]: number } = {
    'location': 0,
    'user': 1,
    'mapping-upload': 2,
    'entity': 3,
  };

  // Get initial tab from URL or default to first tab
  const getInitialTab = () => {
    // Check if pathname contains a known tab
    const pathSegments = location.pathname.split('/');
    const lastSegment = pathSegments[pathSegments.length - 1];
    if (lastSegment && tabMap[lastSegment] !== undefined) {
      return tabMap[lastSegment];
    }
    // If no tab in URL, default to first tab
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
    const tabNames = ['location', 'user', 'mapping-upload', 'entity'];
    navigate(`/settings/people/${tabNames[newValue]}`);
  };

  return (
    <Box>
      {/* Compact Page Header */}
      <Box sx={{ mb: 2, pt: 1 }}>
        <Typography variant="h5" component="h1" sx={{ fontWeight: 700, mb: 0.25, letterSpacing: '-0.01em', fontSize: '1.25rem' }}>
          People
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.875rem' }}>
          Manage locations, users, mappings, and entities
        </Typography>
      </Box>

      {/* Tabs - Standalone, not in card */}
      <Tabs
        value={tabValue}
        onChange={handleTabChange}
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
        <Tab label="Location" />
        <Tab label="User" />
        <Tab label="Mapping Upload" />
        <Tab label="Entity" />
      </Tabs>

      {/* Content Area */}
      <Box>
        {tabValue === 0 && <LocationPage />}
        {tabValue === 1 && <UserPage />}
        {tabValue === 2 && <MappingUploadPage />}
        {tabValue === 3 && <EntityPage />}
      </Box>
    </Box>
  );
};

export default PeopleSettingsPage;

