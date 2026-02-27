import { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  TextField,
  MenuItem,
  Grid,
  FormControl,
  InputLabel,
  Select,
  Checkbox,
  IconButton,
} from '@mui/material';
import {
  ExpandMore,
  Save,
} from '@mui/icons-material';
import StandardCard from '../../../components/common/StandardCard';
import StandardButton from '../../../components/common/StandardButton';
import StandardAlert from '../../../components/common/StandardAlert';
import { getMenuItemsByProduct, getAllMenuIds, MenuConfigItem } from '../../../utils/menuConfig';

// Mock data for roles and users
const mockRoles = [
  { id: 'role-1', name: 'Admin', description: 'Full system access' },
  { id: 'role-2', name: 'DMS Manager', description: 'DMS management' },
  { id: 'role-3', name: 'SFA Manager', description: 'Sales force management' },
  { id: 'role-4', name: 'Sales User', description: 'Sales and order management' },
  { id: 'role-5', name: 'Viewer', description: 'Read-only access' },
];

const mockUsers = [
  { id: 'user-1', name: 'John Doe', email: 'john@example.com', role: 'Admin' },
  { id: 'user-2', name: 'Jane Smith', email: 'jane@example.com', role: 'DMS Manager' },
  { id: 'user-3', name: 'Mike Johnson', email: 'mike@example.com', role: 'SFA Manager' },
  { id: 'user-4', name: 'Sarah Williams', email: 'sarah@example.com', role: 'Sales User' },
];

// Mock existing menu mappings (simulating what's already assigned)
const mockMenuMappings: Record<string, string[]> = {
  'role-1-DMS': ['dms-dashboard', 'dms-transactions', 'dms-orders', 'dms-inventory', 'dms-target', 'dms-scheme', 'dms-reports', 'dms-settings'],
  'role-1-SFA': ['sfa-dashboard', 'sfa-visits', 'sfa-leads', 'sfa-customers', 'sfa-follow-ups', 'sfa-field-orders', 'sfa-content', 'sfa-reports'],
  'role-2-DMS': ['dms-dashboard', 'dms-transactions', 'dms-orders', 'dms-inventory'],
  'user-1-DMS': ['dms-dashboard', 'dms-transactions'],
  'user-1-SFA': ['sfa-dashboard', 'sfa-visits', 'sfa-leads'],
};

const WebSettingsPage = () => {
  const [type, setType] = useState<'User' | 'Role'>('Role');
  const [product, setProduct] = useState<'DMS' | 'SFA'>('DMS');
  const [selectedRoleId, setSelectedRoleId] = useState<string>('');
  const [selectedUserId, setSelectedUserId] = useState<string>('');
  const [selectedRoleForUser, setSelectedRoleForUser] = useState<string>(''); // Role selection when Type is User
  const [selectedMenus, setSelectedMenus] = useState<string[]>([]);
  const [expandedMenus, setExpandedMenus] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  // Get available menus based on product
  const availableMenus = getMenuItemsByProduct(product);

  // Filter users based on selected role when Type is User
  const filteredUsers = selectedRoleForUser
    ? mockUsers.filter((user) => {
        const selectedRole = mockRoles.find((r) => r.id === selectedRoleForUser);
        return selectedRole && user.role === selectedRole.name;
      })
    : [];

  // Load existing menu mappings when filters change
  useEffect(() => {
    if (type === 'Role' && selectedRoleId) {
      const key = `${selectedRoleId}-${product}`;
      setSelectedMenus(mockMenuMappings[key] || []);
    } else if (type === 'User' && selectedUserId) {
      const key = `${selectedUserId}-${product}`;
      setSelectedMenus(mockMenuMappings[key] || []);
    } else {
      setSelectedMenus([]);
    }
  }, [type, product, selectedRoleId, selectedUserId]);

  const handleToggleMenu = (menuId: string, item: MenuConfigItem) => {
    let newSelectedMenus: string[] = [];
    
    if (selectedMenus.includes(menuId)) {
      // Deselect this menu and all its children
      newSelectedMenus = selectedMenus.filter((id) => id !== menuId);
      if (item.children) {
        const childIds = getAllMenuIds(item.children);
        newSelectedMenus = newSelectedMenus.filter((id) => !childIds.includes(id));
      }
    } else {
      // Select this menu and all its children
      newSelectedMenus = [...selectedMenus, menuId];
      if (item.children) {
        const childIds = getAllMenuIds(item.children);
        newSelectedMenus = [...newSelectedMenus, ...childIds];
      }
    }
    
    setSelectedMenus(newSelectedMenus);
  };

  const handleToggleExpand = (menuId: string) => {
    if (expandedMenus.includes(menuId)) {
      setExpandedMenus(expandedMenus.filter((id) => id !== menuId));
    } else {
      setExpandedMenus([...expandedMenus, menuId]);
    }
  };

  const handleSelectAll = () => {
    const allMenuIds = getAllMenuIds(availableMenus);
    setSelectedMenus(allMenuIds);
  };

  const handleDeselectAll = () => {
    setSelectedMenus([]);
  };

  const handleSave = async () => {
    setError('');
    setSuccess(false);

    // Validation
    if (type === 'Role' && !selectedRoleId) {
      setError('Please select a role');
      return;
    }
    if (type === 'User' && !selectedUserId) {
      setError('Please select a user');
      return;
    }

    try {
      const key = type === 'Role' 
        ? `${selectedRoleId}-${product}`
        : `${selectedUserId}-${product}`;
      
      // TODO: Replace with actual API call
      console.log('Saving menu mapping:', {
        type,
        product,
        [type === 'Role' ? 'roleId' : 'userId']: type === 'Role' ? selectedRoleId : selectedUserId,
        menuIds: selectedMenus,
      });

      // Update mock mappings
      mockMenuMappings[key] = selectedMenus;

      await new Promise((resolve) => setTimeout(resolve, 1000));
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save menu mapping');
    }
  };

  const filteredMenus = availableMenus.filter((menu) =>
    menu.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    menu.path.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const renderMenuTree = (items: MenuConfigItem[], level = 0) => {
    return items.map((item) => {
      const hasChildren = item.children && item.children.length > 0;
      const isExpanded = expandedMenus.includes(item.id);
      const isSelected = selectedMenus.includes(item.id);
      const childIds = hasChildren && item.children ? getAllMenuIds(item.children) : [];
      const allChildrenSelected = hasChildren && childIds.length > 0 && childIds.every((id) => selectedMenus.includes(id));
      const someChildrenSelected = hasChildren && childIds.some((id) => selectedMenus.includes(id));

      return (
        <Box key={item.id} sx={{ mb: 1 }}>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              p: 1.5,
              borderRadius: 1,
              bgcolor: isSelected || allChildrenSelected ? 'rgba(94, 114, 228, 0.08)' : 'transparent',
              border: isSelected || allChildrenSelected ? '1px solid #5e72e4' : '1px solid transparent',
              '&:hover': {
                bgcolor: 'rgba(94, 114, 228, 0.04)',
              },
            }}
          >
            <Checkbox
              checked={isSelected || allChildrenSelected}
              indeterminate={hasChildren && !allChildrenSelected && someChildrenSelected}
              onChange={() => handleToggleMenu(item.id, item)}
              sx={{ mr: 1 }}
            />
            <Box sx={{ flexGrow: 1, ml: level * 2 }}>
              <Typography variant="body2" sx={{ fontWeight: 600, color: '#344767' }}>
                {item.title}
              </Typography>
              <Typography variant="caption" sx={{ color: '#8392ab' }}>
                {item.path}
              </Typography>
            </Box>
            {hasChildren && (
              <IconButton
                size="small"
                onClick={() => handleToggleExpand(item.id)}
                sx={{ ml: 1 }}
              >
                <ExpandMore sx={{ transform: isExpanded ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
              </IconButton>
            )}
          </Box>
          {hasChildren && isExpanded && item.children && (
            <Box sx={{ ml: 4, mt: 1 }}>
              {renderMenuTree(item.children, level + 1)}
            </Box>
          )}
        </Box>
      );
    });
  };

  return (
    <Box>
      {error && (
        <StandardAlert severity="error" onClose={() => setError('')}>
          {error}
        </StandardAlert>
      )}

      {success && (
        <StandardAlert severity="success">
          Menu access saved successfully!
        </StandardAlert>
      )}

      {/* Filter Section */}
      <StandardCard>
        <Typography variant="h6" sx={{ mb: 2, fontWeight: 600, color: '#344767' }}>
          Select Filters
        </Typography>

        <Grid container spacing={2}>
          <Grid item xs={12} md={3}>
            <FormControl fullWidth size="small">
              <InputLabel>Type</InputLabel>
              <Select
                value={type}
                onChange={(e) => {
                  setType(e.target.value as 'User' | 'Role');
                  setSelectedRoleId('');
                  setSelectedUserId('');
                  setSelectedRoleForUser('');
                  setSelectedMenus([]);
                }}
                label="Type"
              >
                <MenuItem value="Role">Role</MenuItem>
                <MenuItem value="User">User</MenuItem>
              </Select>
            </FormControl>
          </Grid>

          <Grid item xs={12} md={3}>
            <FormControl fullWidth size="small">
              <InputLabel>Product</InputLabel>
              <Select
                value={product}
                onChange={(e) => {
                  setProduct(e.target.value as 'DMS' | 'SFA');
                  setSelectedMenus([]);
                }}
                label="Product"
              >
                <MenuItem value="DMS">DMS</MenuItem>
                <MenuItem value="SFA">SFA</MenuItem>
              </Select>
            </FormControl>
          </Grid>

          {type === 'Role' && (
            <Grid item xs={12} md={3}>
              <FormControl fullWidth size="small">
                <InputLabel>Role</InputLabel>
                <Select
                  value={selectedRoleId}
                  onChange={(e) => setSelectedRoleId(e.target.value)}
                  label="Role"
                >
                  {mockRoles.map((role) => (
                    <MenuItem key={role.id} value={role.id}>
                      {role.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
          )}

          {type === 'User' && (
            <>
              <Grid item xs={12} md={3}>
                <FormControl fullWidth size="small">
                  <InputLabel>Role</InputLabel>
                  <Select
                    value={selectedRoleForUser}
                    onChange={(e) => {
                      setSelectedRoleForUser(e.target.value);
                      setSelectedUserId(''); // Reset user selection when role changes
                      setSelectedMenus([]);
                    }}
                    label="Role"
                  >
                    <MenuItem value="">
                      <em>Select Role</em>
                    </MenuItem>
                    {mockRoles.map((role) => (
                      <MenuItem key={role.id} value={role.id}>
                        {role.name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={3}>
                <FormControl fullWidth size="small" disabled={!selectedRoleForUser}>
                  <InputLabel>User</InputLabel>
                  <Select
                    value={selectedUserId}
                    onChange={(e) => setSelectedUserId(e.target.value)}
                    label="User"
                  >
                    {filteredUsers.length === 0 ? (
                      <MenuItem value="" disabled>
                        {selectedRoleForUser ? 'No users found for this role' : 'Select a role first'}
                      </MenuItem>
                    ) : (
                      filteredUsers.map((user) => (
                        <MenuItem key={user.id} value={user.id}>
                          {user.name} ({user.email})
                        </MenuItem>
                      ))
                    )}
                  </Select>
                </FormControl>
              </Grid>
            </>
          )}
        </Grid>
      </StandardCard>

      {/* Menu Selection Section */}
      {(type === 'Role' && selectedRoleId) || (type === 'User' && selectedRoleForUser && selectedUserId) ? (
        <Box sx={{ mt: 3 }}>
          <StandardCard>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6" sx={{ fontWeight: 600, color: '#344767' }}>
                Menus and Pages
              </Typography>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <StandardButton
                  buttonVariant="outline"
                  onClick={handleSelectAll}
                  size="small"
                >
                  Select All
                </StandardButton>
                <StandardButton
                  buttonVariant="outline"
                  onClick={handleDeselectAll}
                  size="small"
                >
                  Deselect All
                </StandardButton>
              </Box>
            </Box>

            <TextField
              fullWidth
              size="small"
              placeholder="Search menus..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              sx={{ mb: 2 }}
            />

            <Box
              sx={{
                maxHeight: '500px',
                overflowY: 'auto',
                border: '1px solid',
                borderColor: '#e9ecef',
                borderRadius: 1,
                p: 2,
              }}
            >
              {filteredMenus.length === 0 ? (
                <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', py: 4 }}>
                  No menus found
                </Typography>
              ) : (
                renderMenuTree(filteredMenus)
              )}
            </Box>

            <Box sx={{ mt: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="body2" color="text.secondary">
                {selectedMenus.length} of {getAllMenuIds(availableMenus).length} menus selected
              </Typography>
              <StandardButton
                buttonVariant="primary"
                onClick={handleSave}
                startIcon={<Save />}
              >
                Save Menu Access
              </StandardButton>
            </Box>
          </StandardCard>
        </Box>
      ) : (
        <Box sx={{ mt: 3 }}>
          <StandardCard>
            <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', py: 4 }}>
              {type === 'Role' 
                ? 'Please select a role to configure menu access'
                : selectedRoleForUser
                ? 'Please select a user to configure menu access'
                : 'Please select a role first, then select a user to configure menu access'}
            </Typography>
          </StandardCard>
        </Box>
      )}
    </Box>
  );
};

export default WebSettingsPage;
