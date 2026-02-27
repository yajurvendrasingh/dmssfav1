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
  PointOfSale as SalesIcon,
  Inventory2 as StockIcon,
  ShoppingCart as OrderIcon,
  MoreHoriz as MiscellaneousIcon,
} from '@mui/icons-material';

const ReportsPage = () => {
  const navigate = useNavigate();

  const reportCategories = [
    {
      title: 'Sales',
      icon: <SalesIcon />,
      items: [
        { label: 'Sale Report', path: '/reports/sales/sale-report' },
        { label: 'Serial Number Movement', path: '/reports/sales/serial-number-movement' },
      ],
      defaultPath: '/reports/sales/sale-report',
    },
    {
      title: 'Stock',
      icon: <StockIcon />,
      items: [
        { label: 'Stock Report', path: '/reports/stock/stock-report' },
        { label: 'Stock Adjustment Report', path: '/reports/stock/stock-adjustment-report' },
      ],
      defaultPath: '/reports/stock/stock-report',
    },
    {
      title: 'Order',
      icon: <OrderIcon />,
      items: [
        { label: 'Order Report', path: '/reports/order/order-report' },
      ],
      defaultPath: '/reports/order/order-report',
    },
    {
      title: 'Miscellaneous',
      icon: <MiscellaneousIcon />,
      items: [
        { label: 'Last Login Report', path: '/reports/miscellaneous/last-login-report' },
        { label: 'Report Download Log', path: '/reports/miscellaneous/report-download-log' },
      ],
      defaultPath: '/reports/miscellaneous/last-login-report',
    },
  ];

  return (
    <Box>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" component="h1" sx={{ fontWeight: 700, mb: 0.5, color: '#344767', fontSize: '1.5rem' }}>
          Reports
        </Typography>
        <Typography variant="body1" sx={{ color: '#8392ab', fontSize: '0.875rem' }}>
          View and download various system reports
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {reportCategories.map((category) => (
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
                <List sx={{ p: 0 }}>
                  {category.items.map((item, itemIndex) => (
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
                      {itemIndex < category.items.length - 1 && <Divider sx={{ borderColor: '#e9ecef' }} />}
                    </Box>
                  ))}
                </List>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default ReportsPage;

