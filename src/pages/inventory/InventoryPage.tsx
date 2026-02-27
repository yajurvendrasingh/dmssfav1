import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Box, Typography, Tabs, Tab } from '@mui/material';
import StockAdjustmentPage from './StockAdjustmentPage';
import OpeningStockUploadPage from './OpeningStockUploadPage';
import GRNUploadPage from './GRNUploadPage';

const InventoryPage = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const tabMap: { [key: string]: number } = {
    'adjustment': 0,
    'opening-stock': 1,
    'grn': 2,
  };

  const getInitialTab = () => {
    const pathSegments = location.pathname.split('/');
    const lastSegment = pathSegments[pathSegments.length - 1];
    if (lastSegment && tabMap[lastSegment] !== undefined) {
      return tabMap[lastSegment];
    }
    return 0;
  };

  const [tabValue, setTabValue] = useState(getInitialTab());

  useEffect(() => {
    const newTab = getInitialTab();
    setTabValue(newTab);
  }, [location.pathname]);

  const handleTabChange = (_event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
    const tabNames = ['adjustment', 'opening-stock', 'grn'];
    navigate(`/inventory/${tabNames[newValue]}`);
  };

  return (
    <Box>
      {/* Compact Page Header */}
      <Box sx={{ mb: 2, pt: 1 }}>
        <Typography variant="h5" component="h1" sx={{ fontWeight: 700, mb: 0.25, letterSpacing: '-0.01em', fontSize: '1.25rem' }}>
          Inventory
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.875rem' }}>
          Manage inventory and stock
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
        <Tab label="Stock Adjustment" />
        <Tab label="Opening Stock Upload" />
        <Tab label="GRN Upload" />
      </Tabs>

      {/* Content Area */}
      <Box>
        {tabValue === 0 && <StockAdjustmentPage />}
        {tabValue === 1 && <OpeningStockUploadPage />}
        {tabValue === 2 && <GRNUploadPage />}
      </Box>
    </Box>
  );
};

export default InventoryPage;

