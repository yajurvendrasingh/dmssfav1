import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Box, Typography, Tabs, Tab } from '@mui/material';
import ProductUploadPage from './ProductUploadPage';
import BrandPage from './BrandPage';
import CategoryPage from './CategoryPage';
import SubCategoryPage from './SubCategoryPage';
import ModelPage from './ModelPage';
import ColorPage from './ColorPage';
import SKUPage from './SKUPage';
import FocusModelPage from './FocusModelPage';
import PricePage from './PricePage';

const ProductSettingsPage = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Map URL paths to tab indices
  const tabMap: { [key: string]: number } = {
    'upload': 0,
    'brand': 1,
    'category': 2,
    'sub-category': 3,
    'model': 4,
    'color': 5,
    'sku': 6,
    'focus-model': 7,
    'price': 8,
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
    const tabNames = ['upload', 'brand', 'category', 'sub-category', 'model', 'color', 'sku', 'focus-model', 'price'];
    navigate(`/settings/product/${tabNames[newValue]}`);
  };

  return (
    <Box>
      {/* Compact Page Header */}
      <Box sx={{ mb: 2, pt: 1 }}>
        <Typography variant="h5" component="h1" sx={{ fontWeight: 700, mb: 0.25, letterSpacing: '-0.01em', fontSize: '1.25rem' }}>
          Product
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.875rem' }}>
          Manage products, brands, categories, models, and pricing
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
        <Tab label="Upload" />
        <Tab label="Brand" />
        <Tab label="Category" />
        <Tab label="Sub Category" />
        <Tab label="Model" />
        <Tab label="Color" />
        <Tab label="SKU" />
        <Tab label="Focus Model" />
        <Tab label="Price" />
      </Tabs>

      {/* Content Area */}
      <Box>
        {tabValue === 0 && <ProductUploadPage />}
        {tabValue === 1 && <BrandPage />}
        {tabValue === 2 && <CategoryPage />}
        {tabValue === 3 && <SubCategoryPage />}
        {tabValue === 4 && <ModelPage />}
        {tabValue === 5 && <ColorPage />}
        {tabValue === 6 && <SKUPage />}
        {tabValue === 7 && <FocusModelPage />}
        {tabValue === 8 && <PricePage />}
      </Box>
    </Box>
  );
};

export default ProductSettingsPage;

