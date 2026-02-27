import { useState, useEffect, Fragment } from 'react';
import { Outlet, Link as RouterLink, useLocation, useNavigate } from 'react-router-dom';
import {
  Box,
  CssBaseline,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography,
  InputBase,
  Avatar,
  Badge,
  Collapse,
  Icon,
  AppBar,
  Tooltip,
  Menu,
  MenuItem,
  Divider,
  Select,
  FormControl,
} from '@mui/material';
import {
  Menu as MenuIcon,
  Settings as SettingsIcon,
  NotificationsNone as NotificationsIcon,
  AccountCircle as AccountCircleIcon,
  Search as SearchIcon,
  ExpandLess,
  ExpandMore,
  Logout as LogoutIcon,
  Person as PersonIcon,
  ArrowDropDown as ArrowDropDownIcon,
  LocationOn as VisitIcon,
  PersonAdd as LeadIcon,
  Business as CustomerIcon,
  EventNote as FollowUpIcon,
  AddShoppingCart as FieldOrderIcon,
  Description as ContentIcon,
} from '@mui/icons-material';
import { styled, useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useAuth } from '../context/AuthContext';
import OrganizationSelector from '../components/common/OrganizationSelector';

// Import local SVGs as React components using ?react suffix
import HomeIconSvg from '../../icons/Dashboard.svg?react';
import TransactionsIconSvg from '../../icons/transaction.svg?react';
import OrdersIconSvg from '../../icons/order.svg?react';
import InventoryIconSvg from '../../icons/inventory.svg?react';
import TargetIconSvg from '../../icons/target.svg?react';
import SchemeIconSvg from '../../icons/scheme.svg?react';
import ReportsIconSvg from '../../icons/report.svg?react';

const drawerWidthOpen = 260;
const drawerWidthCollapsed = 70;

interface MenuItem {
  title: string;
  path: string;
  icon: React.ReactElement;
  children?: MenuItem[];
  product?: 'DMS' | 'SFA' | 'COMMON'; // Which product(s) this menu item belongs to
}

// DMS-specific menu items
const dmsMenuConfig: MenuItem[] = [
  {
    title: 'Dashboard',
    path: '/dashboard',
    icon: <HomeIconSvg style={{ width: 20, height: 20 }} />,
    product: 'DMS',
  },
  {
    title: 'Transactions',
    icon: <TransactionsIconSvg style={{ width: 20, height: 20 }} />,
    path: '/transactions/primary-sale',
    product: 'DMS',
  },
  {
    title: 'Transaction Returns',
    icon: <TransactionsIconSvg style={{ width: 20, height: 20 }} />,
    path: '/returns/primary',
    product: 'DMS',
  },
  {
    title: 'Orders',
    icon: <OrdersIconSvg style={{ width: 20, height: 20 }} />,
    path: '/orders/place',
    product: 'DMS',
  },
  {
    title: 'Inventory',
    icon: <InventoryIconSvg style={{ width: 20, height: 20 }} />,
    path: '/inventory/adjustment',
    product: 'DMS',
  },
  {
    title: 'Target',
    icon: <TargetIconSvg style={{ width: 20, height: 20 }} />,
    path: '/target',
    product: 'DMS',
  },
  {
    title: 'Scheme',
    icon: <SchemeIconSvg style={{ width: 20, height: 20 }} />,
    path: '/scheme',
    product: 'DMS',
  },
  {
    title: 'Reports',
    icon: <ReportsIconSvg style={{ width: 20, height: 20 }} />,
    path: '/reports',
    product: 'DMS',
  },
];

// SFA-specific menu items
const sfaMenuConfig: MenuItem[] = [
  {
    title: 'Dashboard',
    path: '/sfa/dashboard',
    icon: <HomeIconSvg style={{ width: 20, height: 20 }} />,
    product: 'SFA',
  },
  {
    title: 'Visits',
    icon: <VisitIcon style={{ width: 20, height: 20 }} />,
    path: '/sfa/visits',
    product: 'SFA',
    children: [
      {
        title: 'Visit Planning',
        path: '/sfa/visits/planning',
        icon: <VisitIcon style={{ width: 16, height: 16 }} />,
      },
      {
        title: 'Visit Execution',
        path: '/sfa/visits/execution',
        icon: <VisitIcon style={{ width: 16, height: 16 }} />,
      },
      {
        title: 'Visit History',
        path: '/sfa/visits/history',
        icon: <VisitIcon style={{ width: 16, height: 16 }} />,
      },
    ],
  },
  {
    title: 'Leads',
    icon: <LeadIcon style={{ width: 20, height: 20 }} />,
    path: '/sfa/leads',
    product: 'SFA',
    children: [
      {
        title: 'My Leads',
        path: '/sfa/leads/my-leads',
        icon: <LeadIcon style={{ width: 16, height: 16 }} />,
      },
      {
        title: 'Team Leads',
        path: '/sfa/leads/team-leads',
        icon: <LeadIcon style={{ width: 16, height: 16 }} />,
      },
      {
        title: 'Lead Funnel',
        path: '/sfa/leads/funnel',
        icon: <LeadIcon style={{ width: 16, height: 16 }} />,
      },
    ],
  },
  {
    title: 'Customers',
    icon: <CustomerIcon style={{ width: 20, height: 20 }} />,
    path: '/sfa/customers',
    product: 'SFA',
    children: [
      {
        title: 'My Customers',
        path: '/sfa/customers/my-customers',
        icon: <CustomerIcon style={{ width: 16, height: 16 }} />,
      },
      {
        title: 'Create Customer',
        path: '/sfa/customers/create',
        icon: <CustomerIcon style={{ width: 16, height: 16 }} />,
      },
    ],
  },
  {
    title: 'Follow-ups',
    icon: <FollowUpIcon style={{ width: 20, height: 20 }} />,
    path: '/sfa/follow-ups',
    product: 'SFA',
    children: [
      {
        title: 'My Activities',
        path: '/sfa/follow-ups/my-activities',
        icon: <FollowUpIcon style={{ width: 16, height: 16 }} />,
      },
      {
        title: 'Team Activities',
        path: '/sfa/follow-ups/team-activities',
        icon: <FollowUpIcon style={{ width: 16, height: 16 }} />,
      },
      {
        title: 'Overdue Activities',
        path: '/sfa/follow-ups/overdue',
        icon: <FollowUpIcon style={{ width: 16, height: 16 }} />,
      },
    ],
  },
  {
    title: 'Field Orders',
    icon: <FieldOrderIcon style={{ width: 20, height: 20 }} />,
    path: '/sfa/field-orders',
    product: 'SFA',
    children: [
      {
        title: 'Create Order',
        path: '/sfa/field-orders/create',
        icon: <FieldOrderIcon style={{ width: 16, height: 16 }} />,
      },
      {
        title: 'Order Status',
        path: '/sfa/field-orders/status',
        icon: <FieldOrderIcon style={{ width: 16, height: 16 }} />,
      },
    ],
  },
  {
    title: 'Content',
    icon: <ContentIcon style={{ width: 20, height: 20 }} />,
    path: '/sfa/content',
    product: 'SFA',
    children: [
      {
        title: 'Product Brochures',
        path: '/sfa/content/brochures',
        icon: <ContentIcon style={{ width: 16, height: 16 }} />,
      },
      {
        title: 'Announcements',
        path: '/sfa/content/announcements',
        icon: <ContentIcon style={{ width: 16, height: 16 }} />,
      },
    ],
  },
  {
    title: 'Reports',
    icon: <ReportsIconSvg style={{ width: 20, height: 20 }} />,
    path: '/sfa/reports',
    product: 'SFA',
    children: [
      {
        title: 'Visit Report',
        path: '/sfa/reports/visit',
        icon: <ReportsIconSvg style={{ width: 16, height: 16 }} />,
      },
      {
        title: 'Lead Report',
        path: '/sfa/reports/lead',
        icon: <ReportsIconSvg style={{ width: 16, height: 16 }} />,
      },
      {
        title: 'Activity Report',
        path: '/sfa/reports/activity',
        icon: <ReportsIconSvg style={{ width: 16, height: 16 }} />,
      },
      {
        title: 'Productivity Report',
        path: '/sfa/reports/productivity',
        icon: <ReportsIconSvg style={{ width: 16, height: 16 }} />,
      },
    ],
  },
];

// Function to get menu items based on selected product
const getMenuConfig = (selectedProduct: string): MenuItem[] => {
  if (selectedProduct === 'DMS') {
    return dmsMenuConfig;
  } else if (selectedProduct === 'SFA') {
    return sfaMenuConfig;
  }
  return [];
};

const Search = styled('div')(({ theme }) => ({
  position: 'relative',
  borderRadius: 8,
  backgroundColor: 'rgba(255, 255, 255, 0.1)',
  border: '1px solid rgba(255, 255, 255, 0.2)',
  '&:hover': {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  marginRight: theme.spacing(2),
  marginLeft: 0,
  width: '100%',
  [theme.breakpoints.up('sm')]: {
    marginLeft: theme.spacing(3),
    width: 'auto',
    minWidth: '250px',
  },
}));

const SearchIconWrapper = styled('div')(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: '100%',
  position: 'absolute',
  pointerEvents: 'none',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: 'rgba(255, 255, 255, 0.8)',
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: '#ffffff',
  fontSize: '0.875rem',
  '& .MuiInputBase-input': {
    padding: theme.spacing(1, 1, 1, 0),
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create('width'),
    width: '100%',
    [theme.breakpoints.up('md')]: {
      width: '20ch',
    },
    '&::placeholder': {
      color: 'rgba(255, 255, 255, 0.6)',
      opacity: 1,
    },
  },
}));

const DashboardLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [notificationAnchorEl, setNotificationAnchorEl] = useState<null | HTMLElement>(null);
  const [profileAnchorEl, setProfileAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedProduct, setSelectedProduct] = useState<string>('DMS');
  
  // Get current menu config based on selected product
  const currentMenuConfig = getMenuConfig(selectedProduct);
  
  const [openMenus, setOpenMenus] = useState<{ [key: string]: boolean }>(() => {
    const initialOpenMenus: { [key: string]: boolean } = {};
    // Find the first parent whose child matches the current path for initial open state
    const menuConfigForInit = getMenuConfig('DMS'); // Initialize with DMS menu
    const activeParentOnLoad = menuConfigForInit.find(item =>
      item.children && item.children.some(child => location.pathname.startsWith(child.path))
    );
    if (activeParentOnLoad) {
      initialOpenMenus[activeParentOnLoad.title] = true;
    }
    return initialOpenMenus;
  });
  const [drawerCollapsed, setDrawerCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Reset open menus when product changes
  useEffect(() => {
    setOpenMenus({});
  }, [selectedProduct]);

  useEffect(() => {
    if (isMobile) {
      setDrawerCollapsed(false);
      setMobileOpen(false);
    }
  }, [isMobile]);

  useEffect(() => {
    let activeParentTitle: string | null = null;
    for (const item of currentMenuConfig) {
      if (item.children && item.children.some(child => location.pathname.startsWith(child.path))) {
        activeParentTitle = item.title;
        break;
      }
    }

    if (activeParentTitle) {
      setOpenMenus(currentOpenMenus => {
        // If the active parent is not currently open, or if other menus are open,
        // update state to make only activeParentTitle open.
        if (!currentOpenMenus[activeParentTitle!] || Object.keys(currentOpenMenus).some(k => k !== activeParentTitle && currentOpenMenus[k])) {
          return { [activeParentTitle!]: true };
        }
        return currentOpenMenus; // No change needed if it's already the sole open menu
      });
    }
    // If no parent menu matches the current path, we don't automatically close menus here.
    // User-clicked open menus should persist until another is clicked or the same one is re-clicked.
  }, [location.pathname, currentMenuConfig]); // Re-run if path or menu config changes

  const handleMenuClick = (title: string) => {
    if (drawerCollapsed) {
      setDrawerCollapsed(false); // Expand the drawer
      // Open the clicked menu and ensure all others are closed
      setOpenMenus({ [title]: true }); 
    } else {
      setOpenMenus(prevOpenMenus => {
        // If the clicked menu (title) was already open, clicking it again should close it.
        // (and all others will be/remain closed as per new state {}).
        // If the clicked menu was closed, it should open, and all others should close.
        if (prevOpenMenus[title]) {
          return {}; // Close the currently open menu
        } else {
          return { [title]: true }; // Open the clicked menu, implicitly closing others
        }
      });
    }
  };

  const toggleDrawerCollapse = () => {
    setDrawerCollapsed(!drawerCollapsed);
    if (!drawerCollapsed) {
      setOpenMenus({});
    }
  };

  const handleMobileDrawerToggle = () => {
    setMobileOpen((prev) => !prev);
  };

  const handleNotificationClick = (event: React.MouseEvent<HTMLElement>) => {
    setNotificationAnchorEl(event.currentTarget);
  };

  const handleNotificationClose = () => {
    setNotificationAnchorEl(null);
  };

  const handleProfileClick = (event: React.MouseEvent<HTMLElement>) => {
    setProfileAnchorEl(event.currentTarget);
  };

  const handleProfileClose = () => {
    setProfileAnchorEl(null);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
    handleProfileClose();
  };

  const openNotificationMenu = Boolean(notificationAnchorEl);
  const openProfileMenu = Boolean(profileAnchorEl);

  const currentDrawerWidth = drawerCollapsed ? drawerWidthCollapsed : drawerWidthOpen;
  const contentDrawerWidth = isMobile ? 0 : currentDrawerWidth;

  const drawerContent = (
    <Box sx={{ overflowY: 'auto', overflowX: 'hidden', height: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Toolbar sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: drawerCollapsed ? 'center' : 'flex-start',
        background: '#ffffff',
        color: '#344767',
        minHeight: '80px',
        px: drawerCollapsed ? 1 : 3,
        borderBottom: '1px solid #dee2e6',
      }}>
        <IconButton 
          onClick={toggleDrawerCollapse} 
          sx={{ 
            mr: !drawerCollapsed ? 2 : 0,
            color: '#344767',
            '&:hover': {
              bgcolor: '#f8f9fa',
            },
          }}
        >
          <MenuIcon />
        </IconButton>
        {!drawerCollapsed && (
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Typography variant="h6" noWrap component="div" sx={{ fontWeight: 700, fontSize: '1rem', color: '#344767' }}>
              DMS Corp
            </Typography>
          </Box>
        )}
      </Toolbar>
      {/* Product Selection Dropdown */}
      {!drawerCollapsed && (
        <Box sx={{ px: 2, py: 1.5, borderBottom: '1px solid #dee2e6' }}>
          <FormControl fullWidth size="small">
            <Select
              value={selectedProduct}
              onChange={(e) => setSelectedProduct(e.target.value)}
              sx={{
                bgcolor: '#ffffff',
                borderRadius: 1,
                '& .MuiOutlinedInput-notchedOutline': {
                  borderColor: '#dee2e6',
                },
                '&:hover .MuiOutlinedInput-notchedOutline': {
                  borderColor: '#5e72e4',
                },
                '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                  borderColor: '#5e72e4',
                },
                '& .MuiSelect-select': {
                  py: 1,
                  fontSize: '0.875rem',
                  fontWeight: 500,
                  color: '#344767',
                },
              }}
              IconComponent={ArrowDropDownIcon}
            >
              <MenuItem value="DMS">DMS</MenuItem>
              <MenuItem value="SFA">SFA</MenuItem>
            </Select>
          </FormControl>
        </Box>
      )}
      <List component="nav" sx={{ pt: 0 }}>
        {currentMenuConfig.map((item) => {
          const isMenuOpen = openMenus[item.title] || false;
          
          if (!item.children) {
            // Check if current path starts with the base path (for tab-based routes)
            // e.g., /transactions/primary-sale should match /transactions
            const basePath = item.path ? item.path.split('/').slice(0, 2).join('/') : '';
            const isActive = basePath ? location.pathname.startsWith(basePath) : false;
            return (
              <ListItemButton 
                component={RouterLink} 
                to={item.path || '#'} 
                key={item.title} 
                sx={{ 
                  pl: 2.5, 
                  py: 1.5, 
                  justifyContent: drawerCollapsed ? 'center' : 'flex-start',
                  borderRadius: 2,
                  mx: 1,
                  mb: 0.5,
                  bgcolor: isActive ? 'rgba(94, 114, 228, 0.1)' : 'transparent',
                  color: isActive ? '#5e72e4' : '#344767',
                  '&:hover': {
                    bgcolor: isActive ? 'rgba(94, 114, 228, 0.15)' : 'rgba(94, 114, 228, 0.08)',
                    color: '#5e72e4',
                  },
                }}
              >
                <Tooltip title={drawerCollapsed ? item.title : ''} placement="right">
                  <ListItemIcon sx={{ minWidth: 40, justifyContent: 'center', color: isActive ? '#5e72e4' : '#8392ab' }}>
                    {item.icon}
                  </ListItemIcon>
                </Tooltip>
                {!drawerCollapsed && (
                  <ListItemText 
                    primary={item.title} 
                    primaryTypographyProps={{ 
                      fontWeight: isActive ? 600 : 500, 
                      fontSize: '0.875rem',
                    }} 
                  />
                )}
              </ListItemButton>
            );
          }

          const isParentActive = isMenuOpen || (item.children && item.children.some(child => location.pathname.startsWith(child.path)));
          
          return (
            <Fragment key={item.title}>
              <ListItemButton 
                onClick={() => handleMenuClick(item.title)} 
                sx={{ 
                  pl: 2.5, 
                  py: 1.5, 
                  bgcolor: isMenuOpen && !drawerCollapsed ? 'rgba(94, 114, 228, 0.1)' : 'transparent',
                  justifyContent: drawerCollapsed ? 'center' : 'flex-start',
                  borderRadius: 2,
                  mx: 1,
                  mb: 0.5,
                  color: isParentActive ? '#5e72e4' : '#344767',
                  '&:hover': {
                    bgcolor: isMenuOpen && !drawerCollapsed ? 'rgba(94, 114, 228, 0.15)' : 'rgba(94, 114, 228, 0.08)',
                    color: '#5e72e4',
                  },
                }}
              >
                <Tooltip title={drawerCollapsed ? item.title : ''} placement="right">
                  <ListItemIcon sx={{ minWidth: 40, justifyContent: 'center', color: isParentActive ? '#5e72e4' : '#8392ab' }}>
                    {item.icon}
                  </ListItemIcon>
                </Tooltip>
                {!drawerCollapsed && 
                  <ListItemText 
                    primary={item.title} 
                    primaryTypographyProps={{ 
                      fontWeight: isParentActive ? 600 : 500,
                      fontSize: '0.95rem',
                    }} 
                  />}
                {!drawerCollapsed && (isParentActive ? <ExpandLess sx={{color: '#5e72e4'}}/> : <ExpandMore sx={{color: '#8392ab'}}/>)}
              </ListItemButton>
              {!drawerCollapsed && (
                <Collapse in={isMenuOpen} timeout="auto" unmountOnExit>
                  <List component="div" disablePadding>
                    {item.children.map((child) => {
                      const isChildActive = location.pathname.startsWith(child.path);
                      return (
                        <ListItemButton
                          key={child.title}
                          component={RouterLink}
                          to={child.path}
                          sx={{ 
                            pl: 5, 
                            py: 1.2,
                            borderRadius: 2,
                            mx: 1,
                            mb: 0.5,
                            bgcolor: isChildActive ? 'rgba(94, 114, 228, 0.1)' : 'transparent',
                            color: isChildActive ? '#5e72e4' : '#344767',
                            '&:hover': {
                              bgcolor: isChildActive ? 'rgba(94, 114, 228, 0.15)' : 'rgba(94, 114, 228, 0.08)',
                              color: '#5e72e4',
                            },
                          }}
                        >
                          <ListItemIcon sx={{ minWidth: 30, color: isChildActive ? '#5e72e4' : '#8392ab' }}>
                            {child.icon || <Icon sx={{ fontSize: 12, width: 20, textAlign: 'center' }}>fiber_manual_record</Icon>}
                          </ListItemIcon>
                          <ListItemText 
                            primary={child.title} 
                            primaryTypographyProps={{ 
                              fontSize: '0.875rem', 
                              fontWeight: isChildActive ? 600 : 500,
                            }} 
                          />
                        </ListItemButton>
                      );
                    })}
                  </List>
                </Collapse>
              )}
            </Fragment>
          );
        })}
      </List>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', height: '100vh' }}>
      <CssBaseline />
      <Drawer
        variant={isMobile ? 'temporary' : 'permanent'}
        open={isMobile ? mobileOpen : true}
        onClose={isMobile ? handleMobileDrawerToggle : undefined}
        ModalProps={isMobile ? { keepMounted: true } : undefined}
        sx={{
          width: currentDrawerWidth,
          flexShrink: 0,
          position: isMobile ? 'absolute' : 'fixed',
          height: '100vh',
          transition: (theme) => theme.transitions.create('width', {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.enteringScreen,
          }),
          [`& .MuiDrawer-paper`]: { 
            width: currentDrawerWidth,
            boxSizing: 'border-box', 
            background: '#f8f9fa',
            borderRight: '1px solid #dee2e6',
            position: isMobile ? 'absolute' : 'fixed',
            height: '100vh',
            overflowX: 'hidden',
            transition: (theme) => theme.transitions.create('width', {
              easing: theme.transitions.easing.sharp,
              duration: theme.transitions.duration.enteringScreen,
            }),
          },
        }}
      >
        {drawerContent}
      </Drawer>
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          backgroundColor: '#f8f9fa',
          width: isMobile ? '100%' : `calc(100% - ${contentDrawerWidth}px)`,
          marginLeft: isMobile ? 0 : `${contentDrawerWidth}px`,
          display: 'flex',
          flexDirection: 'column',
          minHeight: '100vh',
          transition: (theme) => theme.transitions.create(['width', 'marginLeft'], {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.enteringScreen,
          }),
        }}
      >
        <AppBar
          position="fixed"
          elevation={0}
          sx={{ 
            background: 'linear-gradient(87deg, #172b4d 0, #1a174d 100%)',
            color: '#ffffff',
            boxShadow: '0 0.25rem 0.375rem -0.0625rem rgba(0, 0, 0, 0.1), 0 0.125rem 0.25rem -0.0625rem rgba(0, 0, 0, 0.06)',
            width: isMobile ? '100%' : `calc(100% - ${contentDrawerWidth}px)`,
            marginLeft: isMobile ? 0 : `${contentDrawerWidth}px`,
            zIndex: (theme) => theme.zIndex.drawer + 1,
            transition: (theme) => theme.transitions.create(['width', 'marginLeft'], {
              easing: theme.transitions.easing.sharp,
              duration: theme.transitions.duration.enteringScreen,
            }),
          }}
        >
          <Toolbar sx={{ minHeight: { xs: 64, sm: 70 }, px: { xs: 1.5, sm: 3 } }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexGrow: 1, minWidth: 0 }}>
              <IconButton 
                edge="start"
                onClick={isMobile ? handleMobileDrawerToggle : toggleDrawerCollapse}
                sx={{ 
                  color: '#ffffff',
                  '&:hover': {
                    bgcolor: 'rgba(255, 255, 255, 0.1)',
                  },
                }}
              >
                <MenuIcon />
              </IconButton>
              {/* SaaS: Organization Selector for Super Admin */}
              <OrganizationSelector />
            </Box>
            <Search sx={{ display: { xs: 'none', md: 'block' } }}>
              <SearchIconWrapper>
                <SearchIcon />
              </SearchIconWrapper>
              <StyledInputBase
                placeholder="Search…"
                inputProps={{ 'aria-label': 'search' }}
              />
            </Search>
            <Tooltip title="Notifications">
              <IconButton 
                onClick={handleNotificationClick}
                sx={{ 
                  ml: 1,
                  color: '#ffffff',
                  '&:hover': {
                    bgcolor: 'rgba(255, 255, 255, 0.1)',
                  },
                }}
              >
                <Badge badgeContent={4} color="error">
                  <NotificationsIcon />
                </Badge>
              </IconButton>
            </Tooltip>
            <Menu
              anchorEl={notificationAnchorEl}
              open={openNotificationMenu}
              onClose={handleNotificationClose}
              anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'right',
              }}
              transformOrigin={{
                vertical: 'top',
                horizontal: 'right',
              }}
              PaperProps={{
                sx: {
                  mt: 1.5,
                  minWidth: 320,
                  maxHeight: 400,
                  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.15)',
                },
              }}
            >
              <Box sx={{ p: 2, pb: 1 }}>
                <Typography variant="h6" sx={{ fontWeight: 700 }}>
                  Notifications
                </Typography>
              </Box>
              <Divider />
              <Box sx={{ maxHeight: 300, overflowY: 'auto' }}>
                <MenuItem onClick={handleNotificationClose} sx={{ py: 1.5 }}>
                  <Box>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      New order received
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      2 minutes ago
                    </Typography>
                  </Box>
                </MenuItem>
                <MenuItem onClick={handleNotificationClose} sx={{ py: 1.5 }}>
                  <Box>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      Order approved
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      1 hour ago
                    </Typography>
                  </Box>
                </MenuItem>
                <MenuItem onClick={handleNotificationClose} sx={{ py: 1.5 }}>
                  <Box>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      Target achievement alert
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      3 hours ago
                    </Typography>
                  </Box>
                </MenuItem>
                <MenuItem onClick={handleNotificationClose} sx={{ py: 1.5 }}>
                  <Box>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      Low stock warning
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      1 day ago
                    </Typography>
                  </Box>
                </MenuItem>
              </Box>
              <Divider />
              <Box sx={{ p: 1, textAlign: 'center' }}>
                <MenuItem 
                  component={RouterLink}
                  to="/notifications"
                  onClick={handleNotificationClose}
                  sx={{ 
                    justifyContent: 'center',
                    color: 'primary.main',
                    fontWeight: 600,
                  }}
                >
                  View All Notifications
                </MenuItem>
              </Box>
            </Menu>
            <Tooltip title="Settings">
              <IconButton 
                onClick={() => navigate('/settings')}
                sx={{ 
                  ml: 0.5,
                  color: '#ffffff',
                  '&:hover': {
                    bgcolor: 'rgba(255, 255, 255, 0.1)',
                  },
                }}
              >
                <SettingsIcon />
              </IconButton>
            </Tooltip>
            <Tooltip title="Profile">
              <IconButton 
                onClick={handleProfileClick}
                sx={{ 
                  ml: 0.5,
                  p: 0.5,
                  '&:hover': {
                    bgcolor: 'rgba(255, 255, 255, 0.1)',
                  },
                }}
              >
                <Avatar sx={{ width: 36, height: 36, bgcolor: 'rgba(255, 255, 255, 0.2)', fontSize: '0.875rem' }}>
                  <AccountCircleIcon />
                </Avatar>
              </IconButton>
            </Tooltip>
            <Menu
              anchorEl={profileAnchorEl}
              open={openProfileMenu}
              onClose={handleProfileClose}
              anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'right',
              }}
              transformOrigin={{
                vertical: 'top',
                horizontal: 'right',
              }}
              PaperProps={{
                sx: {
                  mt: 1.5,
                  minWidth: 200,
                  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.15)',
                },
              }}
            >
              <MenuItem 
                component={RouterLink}
                to="/profile"
                onClick={handleProfileClose}
                sx={{ 
                  py: 1.5,
                  px: 2,
                }}
              >
                <ListItemIcon sx={{ minWidth: 40 }}>
                  <PersonIcon fontSize="small" />
                </ListItemIcon>
                <Typography variant="body2">Go to Profile</Typography>
              </MenuItem>
              <Divider />
              <MenuItem 
                onClick={handleLogout}
                sx={{ 
                  py: 1.5,
                  px: 2,
                  color: 'error.main',
                }}
              >
                <ListItemIcon sx={{ minWidth: 40 }}>
                  <LogoutIcon fontSize="small" sx={{ color: 'error.main' }} />
                </ListItemIcon>
                <Typography variant="body2">Logout</Typography>
              </MenuItem>
            </Menu>
          </Toolbar>
        </AppBar>
        <Box 
          sx={{ 
            mt: { xs: '64px', sm: '70px' }, // Account for fixed AppBar height
            p: { xs: 1.5, sm: 3 }, 
            flexGrow: 1, 
            overflowY: 'auto', 
            overflowX: 'hidden',
            backgroundColor: '#f8f9fa',
            height: { xs: 'calc(100vh - 64px)', sm: 'calc(100vh - 70px)' }, // Full height minus AppBar
          }}
        >
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
};

export default DashboardLayout; 