import { useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  List,
  ListItemButton,
  ListItemText,
  Divider,
} from '@mui/material';
import {
  Business as BusinessIcon,
  Storefront as ChannelIcon,
  People as PeopleIcon,
  Inventory2 as ProductIcon,
  Settings as ModuleIcon,
  Apps as ApplicationIcon,
} from '@mui/icons-material';

const SettingsPage = () => {
  const navigate = useNavigate();

  const settingsCategories = [
    {
      title: 'Application Settings',
      icon: <ApplicationIcon />,
      items: [
        { label: 'Mobile', path: '/settings/application/mobile' },
        { label: 'Web', path: '/settings/application/web' },
        { label: 'Application Configuration', path: '/settings/application/config' },
      ],
      defaultPath: '/settings/application/mobile',
    },
    {
      title: 'Organization',
      icon: <BusinessIcon />,
      items: [
        { label: 'Announcement', path: '/settings/organization/announcement' },
        { label: 'Geography', path: '/settings/organization/geography' },
      ],
      defaultPath: '/settings/organization/announcement',
    },
    {
      title: 'Channel',
      icon: <ChannelIcon />,
      items: [
        { label: 'Sales Channel', path: '/settings/channel/sales-channel' },
        { label: 'Retailer', path: '/settings/channel/retailer' },
      ],
      defaultPath: '/settings/channel/sales-channel',
    },
    {
      title: 'People',
      icon: <PeopleIcon />,
      items: [
        { label: 'Location', path: '/settings/people/location' },
        { label: 'User', path: '/settings/people/user' },
        { label: 'Mapping Upload', path: '/settings/people/mapping-upload' },
        { label: 'Entity', path: '/settings/people/entity' },
      ],
      defaultPath: '/settings/people/location',
    },
    {
      title: 'Product',
      icon: <ProductIcon />,
      items: [
        { label: 'Upload', path: '/settings/product/upload' },
        { label: 'Brand', path: '/settings/product/brand' },
        { label: 'Category', path: '/settings/product/category' },
        { label: 'Sub Category', path: '/settings/product/sub-category' },
        { label: 'Model', path: '/settings/product/model' },
        { label: 'Color', path: '/settings/product/color' },
        { label: 'SKU', path: '/settings/product/sku' },
        { label: 'Focus Model', path: '/settings/product/focus-model' },
        { label: 'Price', path: '/settings/product/price' },
      ],
      defaultPath: '/settings/product/upload',
    },
    {
      title: 'Module',
      icon: <ModuleIcon />,
      items: [
        { label: 'Inventory', path: '/settings/module/inventory' },
        { label: 'Finance', path: '/settings/module/finance' },
      ],
      defaultPath: '/settings/module/inventory',
    },
  ];

  return (
    <Box>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" component="h1" sx={{ fontWeight: 700, mb: 0.5, color: '#344767', fontSize: '1.5rem' }}>
          Settings
        </Typography>
        <Typography variant="body1" sx={{ color: '#8392ab', fontSize: '0.875rem' }}>
          Central configuration and master-management hub
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {settingsCategories.map((category) => (
          <Grid item xs={12} sm={6} md={4} key={category.title}>
            <Card
              elevation={0}
              sx={{
                border: 'none',
                borderRadius: 2,
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                backgroundColor: '#ffffff',
                boxShadow: '0 0.25rem 0.375rem -0.0625rem rgba(0, 0, 0, 0.1), 0 0.125rem 0.25rem -0.0625rem rgba(0, 0, 0, 0.06)',
                transition: 'all 0.15s ease',
                '&:hover': {
                  boxShadow: '0 0.3125rem 0.625rem -0.0625rem rgba(0, 0, 0, 0.12), 0 0.125rem 0.25rem -0.0625rem rgba(0, 0, 0, 0.07)',
                  transform: 'translateY(-2px)',
                },
              }}
            >
              <CardContent sx={{ p: 3, flexGrow: 1, backgroundColor: '#ffffff' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      borderRadius: 2,
                      bgcolor: 'rgba(94, 114, 228, 0.1)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mr: 2,
                      color: '#5e72e4',
                    }}
                  >
                    {category.icon}
                  </Box>
                  <Typography variant="h6" sx={{ fontWeight: 600, color: '#344767', fontSize: '1rem' }}>
                    {category.title}
                  </Typography>
                </Box>
                <Divider sx={{ mb: 2, borderColor: '#e9ecef' }} />
                {category.items.length > 5 ? (
                  <Box sx={{ display: 'flex', gap: 2 }}>
                    {/* First Column - Max 5 items */}
                    <List sx={{ p: 0, flex: 1 }}>
                      {category.items.slice(0, 5).map((item, itemIndex) => (
                        <Box key={item.label}>
                          <ListItemButton
                            onClick={() => navigate(item.path)}
                            sx={{
                              borderRadius: 2,
                              mb: 0.5,
                              py: 1,
                              color: '#344767',
                              '&:hover': {
                                bgcolor: 'rgba(94, 114, 228, 0.08)',
                                color: '#5e72e4',
                              },
                            }}
                          >
                            <ListItemText
                              primary={item.label}
                              primaryTypographyProps={{
                                fontWeight: 500,
                                fontSize: '0.875rem',
                              }}
                            />
                          </ListItemButton>
                          {itemIndex < Math.min(5, category.items.length) - 1 && <Divider sx={{ borderColor: '#e9ecef' }} />}
                        </Box>
                      ))}
                    </List>
                    {/* Second Column - Remaining items */}
                    <List sx={{ p: 0, flex: 1 }}>
                      {category.items.slice(5).map((item, itemIndex) => (
                        <Box key={item.label}>
                          <ListItemButton
                            onClick={() => navigate(item.path)}
                            sx={{
                              borderRadius: 2,
                              mb: 0.5,
                              py: 1,
                              color: '#344767',
                              '&:hover': {
                                bgcolor: 'rgba(94, 114, 228, 0.08)',
                                color: '#5e72e4',
                              },
                            }}
                          >
                            <ListItemText
                              primary={item.label}
                              primaryTypographyProps={{
                                fontWeight: 500,
                                fontSize: '0.875rem',
                              }}
                            />
                          </ListItemButton>
                          {itemIndex < category.items.slice(5).length - 1 && <Divider sx={{ borderColor: '#e9ecef' }} />}
                        </Box>
                      ))}
                    </List>
                  </Box>
                ) : (
                  <List sx={{ p: 0 }}>
                    {category.items.map((item, itemIndex) => (
                      <Box key={item.label}>
                        <ListItemButton
                          onClick={() => navigate(item.path || category.defaultPath || item.path)}
                          sx={{
                            borderRadius: 2,
                            mb: 0.5,
                            py: 1,
                            color: '#344767',
                            '&:hover': {
                              bgcolor: 'rgba(94, 114, 228, 0.08)',
                              color: '#5e72e4',
                            },
                          }}
                        >
                          <ListItemText
                            primary={item.label}
                            primaryTypographyProps={{
                              fontWeight: 500,
                              fontSize: '0.875rem',
                            }}
                          />
                        </ListItemButton>
                        {itemIndex < category.items.length - 1 && <Divider sx={{ borderColor: '#e9ecef' }} />}
                      </Box>
                    ))}
                  </List>
                )}
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default SettingsPage;
