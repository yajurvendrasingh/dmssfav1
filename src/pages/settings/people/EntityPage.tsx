import { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Accordion,
  AccordionSummary,
  TextField,
  MenuItem,
  Button,
  Grid,
  IconButton,
  Switch,
  FormControlLabel,
  Checkbox,
  FormGroup,
  Alert,
  InputAdornment,
} from '@mui/material';
import {
  ExpandMore,
  Add,
  Visibility,
  Edit,
  FirstPage,
  LastPage,
  KeyboardArrowLeft,
  KeyboardArrowRight,
  Search,
} from '@mui/icons-material';
import DataTable from '../../../components/common/DataTable';

interface Role {
  id: string;
  roleName: string;
  status: boolean;
}

const EntityPage = () => {
  const [accordionExpanded, setAccordionExpanded] = useState<string | false>(false);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [formData, setFormData] = useState({
    baseEntityType: '',
    entityType: '',
    autoCodeMode: '',
    channelLevel: '',
    reportingHierarchyLevel: '',
    billToRetailer: '',
    stockTransferMode: '',
    targetMode: '',
    stockMaintainMode: '',
    backDaysAllowedForSale: '',
    backDaysAllowedForSaleReturn: '',
    reportingOrganizationHierarchy: '',
    workingFromTime: '',
    workingToTime: '',
  });

  const [selectedParentSalesChannels, setSelectedParentSalesChannels] = useState<string[]>([]);
  const [selectedStockTransferMappings, setSelectedStockTransferMappings] = useState<string[]>([]);
  const [roles, setRoles] = useState<Role[]>([]);
  const [newRoleName, setNewRoleName] = useState('');
  const [rolePage, setRolePage] = useState(0);
  const [roleRowsPerPage, setRoleRowsPerPage] = useState(10);

  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  // View state
  const [searchFilters, setSearchFilters] = useState({
    role: '',
    baseEntityType: '',
    status: 'All',
  });
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const handleAccordionChange = (panel: string) => (_event: React.SyntheticEvent, isExpanded: boolean) => {
    setAccordionExpanded(isExpanded ? panel : false);
    if (!isExpanded && panel === 'view') {
      setShowSearchResults(false);
    }
  };

  const handleInputChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setError('');
  };

  const handleParentSalesChannelToggle = (channelId: string) => {
    setSelectedParentSalesChannels((prev) =>
      prev.includes(channelId) ? prev.filter((id) => id !== channelId) : [...prev, channelId]
    );
  };

  const handleStockTransferMappingToggle = (mappingId: string) => {
    setSelectedStockTransferMappings((prev) =>
      prev.includes(mappingId) ? prev.filter((id) => id !== mappingId) : [...prev, mappingId]
    );
  };

  const handleAddRole = () => {
    if (!newRoleName.trim()) {
      return;
    }
    const newRole: Role = {
      id: `role_${Date.now()}`,
      roleName: newRoleName.trim(),
      status: true,
    };
    setRoles((prev) => [...prev, newRole]);
    setNewRoleName('');
  };

  const handleRoleStatusToggle = (roleId: string, currentStatus: boolean) => {
    setRoles((prev) =>
      prev.map((role) => (role.id === roleId ? { ...role, status: !currentStatus } : role))
    );
  };

  const handleEditRole = (role: Role) => {
    setNewRoleName(role.roleName);
    setRoles((prev) => prev.filter((r) => r.id !== role.id));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validate required fields
    const requiredFields = [
      'baseEntityType',
      'entityType',
      'autoCodeMode',
      'channelLevel',
      'billToRetailer',
      'targetMode',
      'stockMaintainMode',
      'reportingOrganizationHierarchy',
    ];
    const missingFields = requiredFields.filter((field) => !formData[field as keyof typeof formData]);

    if (missingFields.length > 0) {
      setError('Please fill in all required fields.');
      return;
    }

    setLoading(true);
    // TODO: Replace with actual API call
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    }, 1000);
  };

  const handleCancel = () => {
    setFormData({
      baseEntityType: '',
      entityType: '',
      autoCodeMode: '',
      channelLevel: '',
      reportingHierarchyLevel: '',
      billToRetailer: '',
      stockTransferMode: '',
      targetMode: '',
      stockMaintainMode: '',
      backDaysAllowedForSale: '',
      backDaysAllowedForSaleReturn: '',
      reportingOrganizationHierarchy: '',
      workingFromTime: '',
      workingToTime: '',
    });
    setSelectedParentSalesChannels([]);
    setSelectedStockTransferMappings([]);
    setRoles([]);
    setNewRoleName('');
    setError('');
    setSuccess(false);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchFilters({
      ...searchFilters,
      [e.target.name]: e.target.value,
    });
  };

  const handleSearch = () => {
    setShowSearchResults(true);
    setPage(0);
  };

  const handleClearSearch = () => {
    setSearchFilters({
      role: '',
      baseEntityType: '',
      status: 'All',
    });
    setShowSearchResults(false);
  };

  const handleStatusToggle = (id: string, currentStatus: boolean) => {
    console.log(`Toggling status for ID: ${id} to ${!currentStatus}`);
    // TODO: Implement API call to update status
  };

  const handleEdit = (row: any) => {
    console.log('Edit row:', row);
    // TODO: Navigate to edit page or open edit modal
  };

  // Mock data for dropdowns
  const baseEntityTypeOptions = [
    { value: 'type1', label: 'Type 1' },
    { value: 'type2', label: 'Type 2' },
  ];
  const autoCodeModeOptions = [
    { value: 'auto', label: 'Auto' },
    { value: 'manual', label: 'Manual' },
  ];
  const channelLevelOptions = [
    { value: 'level1', label: 'Level 1' },
    { value: 'level2', label: 'Level 2' },
  ];
  const reportingHierarchyLevelOptions = [
    { value: 'rh1', label: 'RH Level 1' },
    { value: 'rh2', label: 'RH Level 2' },
  ];
  const billToRetailerOptions = [
    { value: 'yes', label: 'Yes' },
    { value: 'no', label: 'No' },
  ];
  const stockTransferModeOptions = [
    { value: 'mode1', label: 'Mode 1' },
    { value: 'mode2', label: 'Mode 2' },
  ];
  const targetModeOptions = [
    { value: 'target1', label: 'Target Mode 1' },
    { value: 'target2', label: 'Target Mode 2' },
  ];
  const stockMaintainModeOptions = [
    { value: 'maintain1', label: 'Maintain Mode 1' },
    { value: 'maintain2', label: 'Maintain Mode 2' },
  ];
  const reportingOrganizationHierarchyOptions = [
    { value: 'roh1', label: 'ROH 1' },
    { value: 'roh2', label: 'ROH 2' },
  ];
  const parentSalesChannelOptions = [
    { id: 'psc1', name: 'Channel 1' },
    { id: 'psc2', name: 'Channel 2' },
    { id: 'psc3', name: 'Channel 3' },
    { id: 'psc4', name: 'Channel 4' },
  ];
  const stockTransferMappingOptions = [
    { id: 'stm1', name: 'Channel 1' },
    { id: 'stm2', name: 'Channel 2' },
    { id: 'stm3', name: 'Channel 3' },
    { id: 'stm4', name: 'Channel 4' },
  ];
  const roleOptions = [
    { value: 'role1', label: 'Role 1' },
    { value: 'role2', label: 'Role 2' },
  ];

  // Mock data for entity type list
  const mockEntityTypeData = [
    {
      id: '1',
      role: 'Admin',
      baseEntity: 'Type 1',
      autoCodeMode: 'Auto',
      level: 'Level 1',
      status: true,
    },
    {
      id: '2',
      role: 'Manager',
      baseEntity: 'Type 2',
      autoCodeMode: 'Manual',
      level: 'Level 2',
      status: false,
    },
  ];

  const filteredRows = mockEntityTypeData.filter((row) => {
    return (
      (searchFilters.role === '' || row.role === searchFilters.role) &&
      (searchFilters.baseEntityType === '' || row.baseEntity === searchFilters.baseEntityType) &&
      (searchFilters.status === 'All' || row.status === (searchFilters.status === 'Active'))
    );
  });

  const roleColumns = [
    {
      id: 'sNo',
      label: 'S.No',
      minWidth: 50,
      format: (_value: any, _row: any, index?: number) => {
        if (index === undefined) return '';
        return rolePage * roleRowsPerPage + index + 1;
      },
    },
    { id: 'roleName', label: 'Role Name', minWidth: 150 },
    {
      id: 'status',
      label: 'Status',
      minWidth: 100,
      align: 'center' as const,
      format: (value: boolean, row: any) => {
        if (!row || !row.id) return null;
        return (
          <FormControlLabel
            control={
              <Switch
                checked={value}
                onChange={() => handleRoleStatusToggle(row.id, value)}
                name={`role-status-${row.id}`}
                color="primary"
              />
            }
            label={value ? 'Active' : 'Inactive'}
            labelPlacement="top"
            sx={{ '& .MuiFormControlLabel-label': { fontSize: '0.75rem', color: '#344767' } }}
          />
        );
      },
    },
    {
      id: 'edit',
      label: 'Edit',
      minWidth: 80,
      align: 'center' as const,
      format: (_value: any, row: any) => {
        if (!row || !row.id) return null;
        return (
          <IconButton size="small" onClick={() => handleEditRole(row)} color="info">
            <Edit fontSize="small" />
          </IconButton>
        );
      },
    },
  ];

  const entityTypeColumns = [
    { id: 'role', label: 'Role', minWidth: 120 },
    { id: 'baseEntity', label: 'Base Entity', minWidth: 120 },
    { id: 'autoCodeMode', label: 'Auto Code Mode', minWidth: 120 },
    { id: 'level', label: 'Level', minWidth: 100 },
    {
      id: 'status',
      label: 'Status',
      minWidth: 100,
      align: 'center' as const,
      format: (value: boolean, row: any) => {
        if (!row || !row.id) return null;
        return (
          <FormControlLabel
            control={
              <Switch
                checked={value}
                onChange={() => handleStatusToggle(row.id, value)}
                name={`status-${row.id}`}
                color="primary"
              />
            }
            label={value ? 'Active' : 'Inactive'}
            labelPlacement="top"
            sx={{ '& .MuiFormControlLabel-label': { fontSize: '0.75rem', color: '#344767' } }}
          />
        );
      },
    },
    {
      id: 'edit',
      label: 'Edit',
      minWidth: 80,
      align: 'center' as const,
      format: (_value: any, row: any) => {
        if (!row || !row.id) return null;
        return (
          <IconButton size="small" onClick={() => handleEdit(row)} color="info">
            <Edit fontSize="small" />
          </IconButton>
        );
      },
    },
  ];

  const totalRecords = filteredRows.length;
  const roleTotalRecords = roles.length;

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleRowsPerPageChange = (rowsPerPage: number) => {
    setRowsPerPage(rowsPerPage);
    setPage(0);
  };

  const handleRolePageChange = (newPage: number) => {
    setRolePage(newPage);
  };

  const handleRoleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRoleRowsPerPage(parseInt(event.target.value, 10));
    setRolePage(0);
  };

  const handleRoleRowsPerPageChange = (rowsPerPage: number) => {
    setRoleRowsPerPage(rowsPerPage);
    setRolePage(0);
  };

  const handleJumpToPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    const pageNum = parseInt(event.target.value, 10);
    if (!isNaN(pageNum) && pageNum > 0 && pageNum <= Math.ceil(totalRecords / rowsPerPage)) {
      setPage(pageNum - 1);
    }
  };

  const handleRoleJumpToPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    const pageNum = parseInt(event.target.value, 10);
    if (!isNaN(pageNum) && pageNum > 0 && pageNum <= Math.ceil(roleTotalRecords / roleRowsPerPage)) {
      setRolePage(pageNum - 1);
    }
  };

  return (
    <Box>
      {error && (
        <Alert severity="error" sx={{ mb: 1.5, borderRadius: 2 }}>
          {error}
        </Alert>
      )}
      {success && (
        <Alert severity="success" sx={{ mb: 1.5, borderRadius: 2 }}>
          Entity type created successfully!
        </Alert>
      )}

      {/* Create / Manage Entity Type Accordion - Single Line */}
      <Accordion
        expanded={accordionExpanded === 'create'}
        onChange={handleAccordionChange('create')}
        sx={{
          mb: accordionExpanded === 'create' ? 1.5 : 1.5,
          border: '1px solid',
          borderColor: accordionExpanded === 'create' ? '#5e72e4' : 'divider',
          borderRadius: 1,
          boxShadow: accordionExpanded === 'create' ? '0 0 0 2px rgba(94, 114, 228, 0.2)' : 'none',
          '&:before': {
            display: 'none',
          },
        }}
      >
        <AccordionSummary
          expandIcon={<ExpandMore />}
          sx={{
            minHeight: 48,
            py: 1,
            px: 2,
            '&.Mui-expanded': {
              minHeight: 48,
              bgcolor: accordionExpanded === 'create' ? 'rgba(94, 114, 228, 0.04)' : 'transparent',
            },
            '&:hover': {
              bgcolor: 'rgba(94, 114, 228, 0.04)',
            },
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Add sx={{ fontSize: 20, color: accordionExpanded === 'create' ? '#5e72e4' : '#8392ab' }} />
            <Typography
              variant="body1"
              sx={{
                fontWeight: 600,
                fontSize: '0.875rem',
                color: accordionExpanded === 'create' ? '#5e72e4' : '#344767',
              }}
            >
              Create / Manage Entity Type
            </Typography>
          </Box>
        </AccordionSummary>
      </Accordion>

      {/* Create Entity Form - Single Card - Appears below accordion when expanded */}
      {accordionExpanded === 'create' && (
        <Card
          elevation={0}
          sx={{
            border: '1px solid',
            borderColor: 'divider',
            borderRadius: 1,
            mb: 1.5,
            backgroundColor: '#ffffff',
            boxShadow: '0 0.25rem 0.375rem -0.0625rem rgba(0, 0, 0, 0.1), 0 0.125rem 0.25rem -0.0625rem rgba(0, 0, 0, 0.06)',
          }}
        >
          <CardContent sx={{ p: 2.5 }}>
            <Box component="form" onSubmit={handleSubmit}>
              {/* Manage Entity Type Section */}
              <Box sx={{ mb: 3, pb: 3, borderBottom: '1px dashed', borderColor: 'divider' }}>
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6} md={6}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Base Entity Type *"
                      select
                      required
                      value={formData.baseEntityType}
                      onChange={(e) => handleInputChange('baseEntityType', e.target.value)}
                    >
                      {baseEntityTypeOptions.map((option) => (
                        <MenuItem key={option.value} value={option.value}>
                          {option.label}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Grid>
                  <Grid item xs={12} sm={6} md={6}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Entity Type *"
                      required
                      value={formData.entityType}
                      onChange={(e) => handleInputChange('entityType', e.target.value)}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6} md={6}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Auto Code Mode *"
                      select
                      required
                      value={formData.autoCodeMode}
                      onChange={(e) => handleInputChange('autoCodeMode', e.target.value)}
                    >
                      {autoCodeModeOptions.map((option) => (
                        <MenuItem key={option.value} value={option.value}>
                          {option.label}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Grid>
                  <Grid item xs={12} sm={6} md={6}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Channel Level *"
                      select
                      required
                      value={formData.channelLevel}
                      onChange={(e) => handleInputChange('channelLevel', e.target.value)}
                    >
                      {channelLevelOptions.map((option) => (
                        <MenuItem key={option.value} value={option.value}>
                          {option.label}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Grid>
                  <Grid item xs={12} sm={6} md={6}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Reporting Hierarchy Level"
                      select
                      value={formData.reportingHierarchyLevel}
                      onChange={(e) => handleInputChange('reportingHierarchyLevel', e.target.value)}
                    >
                      {reportingHierarchyLevelOptions.map((option) => (
                        <MenuItem key={option.value} value={option.value}>
                          {option.label}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Grid>
                  <Grid item xs={12} sm={6} md={6}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Bill To Retailer *"
                      select
                      required
                      value={formData.billToRetailer}
                      onChange={(e) => handleInputChange('billToRetailer', e.target.value)}
                    >
                      {billToRetailerOptions.map((option) => (
                        <MenuItem key={option.value} value={option.value}>
                          {option.label}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Grid>
                  <Grid item xs={12} sm={6} md={6}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Stock Transfer Mode"
                      select
                      value={formData.stockTransferMode}
                      onChange={(e) => handleInputChange('stockTransferMode', e.target.value)}
                    >
                      {stockTransferModeOptions.map((option) => (
                        <MenuItem key={option.value} value={option.value}>
                          {option.label}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Grid>
                  <Grid item xs={12} sm={6} md={6}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Target Mode *"
                      select
                      required
                      value={formData.targetMode}
                      onChange={(e) => handleInputChange('targetMode', e.target.value)}
                    >
                      {targetModeOptions.map((option) => (
                        <MenuItem key={option.value} value={option.value}>
                          {option.label}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Grid>
                  <Grid item xs={12} sm={6} md={6}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Stock Maintain Mode *"
                      select
                      required
                      value={formData.stockMaintainMode}
                      onChange={(e) => handleInputChange('stockMaintainMode', e.target.value)}
                    >
                      {stockMaintainModeOptions.map((option) => (
                        <MenuItem key={option.value} value={option.value}>
                          {option.label}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Grid>
                  <Grid item xs={12} sm={6} md={6}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Back Days Allowed For Sale"
                      type="number"
                      value={formData.backDaysAllowedForSale}
                      onChange={(e) => handleInputChange('backDaysAllowedForSale', e.target.value)}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6} md={6}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Back Days Allowed For Sale Return"
                      type="number"
                      value={formData.backDaysAllowedForSaleReturn}
                      onChange={(e) => handleInputChange('backDaysAllowedForSaleReturn', e.target.value)}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6} md={6}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Reporting Organization Hierarchy *"
                      select
                      required
                      value={formData.reportingOrganizationHierarchy}
                      onChange={(e) => handleInputChange('reportingOrganizationHierarchy', e.target.value)}
                    >
                      {reportingOrganizationHierarchyOptions.map((option) => (
                        <MenuItem key={option.value} value={option.value}>
                          {option.label}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Grid>
                  <Grid item xs={12} sm={6} md={6}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Working From Time"
                      type="time"
                      value={formData.workingFromTime}
                      onChange={(e) => handleInputChange('workingFromTime', e.target.value)}
                      InputLabelProps={{ shrink: true }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6} md={6}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Working To Time"
                      type="time"
                      value={formData.workingToTime}
                      onChange={(e) => handleInputChange('workingToTime', e.target.value)}
                      InputLabelProps={{ shrink: true }}
                    />
                </Grid>
                </Grid>
              </Box>

              {/* Parent Sales Channel Section */}
              <Box sx={{ mb: 3, pb: 3, borderBottom: '1px dashed', borderColor: 'divider' }}>
                <Typography variant="subtitle2" sx={{ mb: 1.5, fontWeight: 600, fontSize: '0.875rem', color: '#344767' }}>
                  Parent Sales Channel
                </Typography>
                <FormGroup>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                    {parentSalesChannelOptions.map((channel) => (
                      <FormControlLabel
                        key={channel.id}
                        control={
                          <Checkbox
                            checked={selectedParentSalesChannels.includes(channel.id)}
                            onChange={() => handleParentSalesChannelToggle(channel.id)}
                            size="small"
                          />
                        }
                        label={channel.name}
                        sx={{ m: 0 }}
                      />
                    ))}
                </Box>
                </FormGroup>
              </Box>

              {/* Stock Transfer Mapping Section */}
              <Box sx={{ mb: 3, pb: 3, borderBottom: '1px dashed', borderColor: 'divider' }}>
                <Typography variant="subtitle2" sx={{ mb: 1.5, fontWeight: 600, fontSize: '0.875rem', color: '#344767' }}>
                  Stock Transfer Mapping
                </Typography>
                <FormGroup>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                    {stockTransferMappingOptions.map((mapping) => (
                      <FormControlLabel
                        key={mapping.id}
                        control={
                          <Checkbox
                            checked={selectedStockTransferMappings.includes(mapping.id)}
                            onChange={() => handleStockTransferMappingToggle(mapping.id)}
                            size="small"
                          />
                        }
                        label={mapping.name}
                        sx={{ m: 0 }}
                      />
                    ))}
                </Box>
                </FormGroup>
              </Box>

              {/* Create Role Section */}
              <Box sx={{ mb: 3, pb: 3, borderBottom: '1px dashed', borderColor: 'divider' }}>
                <Typography variant="subtitle2" sx={{ mb: 1.5, fontWeight: 600, fontSize: '0.875rem', color: '#344767' }}>
                  Create Role
                </Typography>
                <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center' }}>
                  <TextField
                    size="small"
                    label="Role Name"
                    value={newRoleName}
                    onChange={(e) => setNewRoleName(e.target.value)}
                    sx={{ flex: 1 }}
                  />
                  <Button
                    variant="contained"
                    onClick={handleAddRole}
                    disabled={!newRoleName.trim()}
                    size="small"
                    startIcon={<Add />}
                    sx={{ px: 2.5, py: 0.75, fontWeight: 600 }}
                  >
                    Add Role
                  </Button>
                </Box>
              </Box>

              {/* Role List Section */}
              <Box sx={{ mb: 2 }}>
                <Typography variant="subtitle2" sx={{ mb: 1.5, fontWeight: 600, fontSize: '0.875rem', color: '#344767' }}>
                  List
                </Typography>
                <DataTable
                  columns={roleColumns}
                  rows={Array.isArray(roles) ? roles : []}
                  page={rolePage}
                  rowsPerPage={roleRowsPerPage}
                  onPageChange={handleRolePageChange}
                  onRowsPerPageChange={handleRoleRowsPerPageChange}
                  totalRows={roleTotalRecords}
                />
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 2, px: 2 }}>
                  <Typography variant="body2" color="text.secondary">
                    TOTAL RECORDS: {roleTotalRecords} / {Math.ceil(roleTotalRecords / roleRowsPerPage) || 1} PAGES
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Typography variant="body2" color="text.secondary">
                      SHOW:
                    </Typography>
                    <TextField
                      select
                      value={roleRowsPerPage}
                      onChange={handleRoleChangeRowsPerPage}
                      size="small"
                      sx={{ width: 80 }}
                    >
                      <MenuItem value={10}>10</MenuItem>
                      <MenuItem value={25}>25</MenuItem>
                      <MenuItem value={50}>50</MenuItem>
                      <MenuItem value={100}>100</MenuItem>
                    </TextField>
                    <Button
                      variant="text"
                      onClick={() => setRolePage(0)}
                      disabled={rolePage === 0}
                      sx={{ minWidth: 'auto', px: 1, textTransform: 'none', color: 'text.secondary' }}
                    >
                      JUMP TO FIRST
                    </Button>
                    <IconButton onClick={() => setRolePage(prev => Math.max(0, prev - 1))} disabled={rolePage === 0} size="small">
                      <KeyboardArrowLeft />
                    </IconButton>
                    <Typography variant="body2" color="text.secondary">
                      PAGE {rolePage + 1}
                    </Typography>
                    <IconButton onClick={() => setRolePage(prev => Math.min(Math.ceil(roleTotalRecords / roleRowsPerPage) - 1, prev + 1))} disabled={rolePage >= Math.ceil(roleTotalRecords / roleRowsPerPage) - 1} size="small">
                      <KeyboardArrowRight />
                    </IconButton>
                    <Button
                      variant="text"
                      onClick={() => setRolePage(Math.ceil(roleTotalRecords / roleRowsPerPage) - 1)}
                      disabled={rolePage >= Math.ceil(roleTotalRecords / roleRowsPerPage) - 1}
                      sx={{ minWidth: 'auto', px: 1, textTransform: 'none', color: 'text.secondary' }}
                    >
                      JUMP TO LAST
                    </Button>
                    <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
                      JUMP TO PAGE:
                    </Typography>
                    <TextField
                      type="number"
                      value={rolePage + 1}
                      onChange={handleRoleJumpToPage}
                      size="small"
                      placeholder="JUMP TO PAGE"
                      sx={{ width: 120 }}
                      InputProps={{
                        endAdornment: (
                          <InputAdornment position="end">
                            <IconButton size="small" edge="end">
                              <Search fontSize="small" />
                            </IconButton>
                          </InputAdornment>
                        ),
                      }}
                      inputProps={{ min: 1, max: Math.ceil(roleTotalRecords / roleRowsPerPage) || 1 }}
                    />
                  </Box>
                </Box>
              </Box>

              {/* Actions */}
              <Box sx={{ display: 'flex', gap: 1.5, justifyContent: 'flex-end', mt: 2, pt: 2, borderTop: '1px dashed', borderColor: 'divider' }}>
                <Button
                  variant="outlined"
                  onClick={handleCancel}
                  size="small"
                  sx={{ px: 2.5, py: 0.75, fontWeight: 600 }}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="contained"
                  disabled={loading}
                  size="small"
                  sx={{ px: 2.5, py: 0.75, fontWeight: 600 }}
                >
                  {loading ? 'Saving...' : 'Save'}
                </Button>
              </Box>
            </Box>
          </CardContent>
        </Card>
      )}

      {/* View / Search Entity Type Accordion - Single Line */}
      <Accordion
        expanded={accordionExpanded === 'view'}
        onChange={handleAccordionChange('view')}
        sx={{
          mb: accordionExpanded === 'view' ? 1.5 : 1.5,
          border: '1px solid',
          borderColor: accordionExpanded === 'view' ? '#5e72e4' : 'divider',
          borderRadius: 1,
          boxShadow: accordionExpanded === 'view' ? '0 0 0 2px rgba(94, 114, 228, 0.2)' : 'none',
          '&:before': {
            display: 'none',
          },
        }}
      >
        <AccordionSummary
          expandIcon={<ExpandMore />}
          sx={{
            minHeight: 48,
            py: 1,
            px: 2,
            '&.Mui-expanded': {
              minHeight: 48,
              bgcolor: accordionExpanded === 'view' ? 'rgba(94, 114, 228, 0.04)' : 'transparent',
            },
            '&:hover': {
              bgcolor: 'rgba(94, 114, 228, 0.04)',
            },
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Visibility sx={{ fontSize: 20, color: accordionExpanded === 'view' ? '#5e72e4' : '#8392ab' }} />
            <Typography
              variant="body1"
              sx={{
                fontWeight: 600,
                fontSize: '0.875rem',
                color: accordionExpanded === 'view' ? '#5e72e4' : '#344767',
              }}
            >
              View / Search Entity Type
            </Typography>
          </Box>
        </AccordionSummary>
      </Accordion>

      {/* Search Card - Appears below accordion when expanded */}
      {accordionExpanded === 'view' && (
        <Card
          elevation={0}
          sx={{
            border: '1px solid',
            borderColor: 'divider',
            borderRadius: 1,
            mb: showSearchResults ? 1.5 : 1.5,
            backgroundColor: '#ffffff',
            boxShadow: '0 0.25rem 0.375rem -0.0625rem rgba(0, 0, 0, 0.1), 0 0.125rem 0.25rem -0.0625rem rgba(0, 0, 0, 0.06)',
          }}
        >
          <CardContent sx={{ p: 2.5 }}>
            <Grid container spacing={1.5} sx={{ mb: 2 }}>
                  <Grid item xs={12} sm={6} md={4}>
                    <TextField
                      fullWidth
                      label="Role"
                      name="role"
                      select
                      value={searchFilters.role}
                      onChange={handleSearchChange}
                      size="small"
                    >
                      <MenuItem value="">All</MenuItem>
                      {roleOptions.map((option) => (
                        <MenuItem key={option.value} value={option.value}>
                          {option.label}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Grid>
                  <Grid item xs={12} sm={6} md={4}>
                    <TextField
                      fullWidth
                      label="Base Entity Type"
                      name="baseEntityType"
                      select
                      value={searchFilters.baseEntityType}
                      onChange={handleSearchChange}
                      size="small"
                    >
                      <MenuItem value="">All</MenuItem>
                      {baseEntityTypeOptions.map((option) => (
                        <MenuItem key={option.value} value={option.value}>
                          {option.label}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Grid>
                  <Grid item xs={12} sm={6} md={4}>
                    <TextField
                      fullWidth
                      label="Status"
                      name="status"
                      select
                      value={searchFilters.status}
                      onChange={handleSearchChange}
                      size="small"
                    >
                      <MenuItem value="All">All</MenuItem>
                      <MenuItem value="Active">Active</MenuItem>
                      <MenuItem value="Inactive">Inactive</MenuItem>
                    </TextField>
                  </Grid>
            </Grid>
            <Box sx={{ display: 'flex', gap: 1.5, justifyContent: 'flex-end' }}>
              <Button variant="outlined" onClick={handleClearSearch} size="small" sx={{ px: 2.5, py: 0.75, fontWeight: 600 }}>
                Cancel
              </Button>
              <Button variant="contained" onClick={handleSearch} size="small" sx={{ px: 2.5, py: 0.75, fontWeight: 600 }}>
                Search
              </Button>
            </Box>
          </CardContent>
        </Card>
      )}

      {/* Entity Type List Card - Appears below search when search is clicked */}
      {accordionExpanded === 'view' && showSearchResults && (
        <Card
          elevation={0}
          sx={{
            border: '1px solid',
            borderColor: 'divider',
            borderRadius: 1,
            backgroundColor: '#ffffff',
            boxShadow: '0 0.25rem 0.375rem -0.0625rem rgba(0, 0, 0, 0.1), 0 0.125rem 0.25rem -0.0625rem rgba(0, 0, 0, 0.06)',
          }}
        >
          <CardContent sx={{ p: 2.5 }}>
                <DataTable
                  columns={entityTypeColumns}
                  rows={filteredRows}
                  page={page}
                  rowsPerPage={rowsPerPage}
                  onPageChange={handlePageChange}
                  onRowsPerPageChange={handleRowsPerPageChange}
                  totalRows={totalRecords}
                />
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 2, px: 2 }}>
                  <Typography variant="body2" color="text.secondary">
                    Total Records: {totalRecords}
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Typography variant="body2" color="text.secondary">
                      Page Size:
                    </Typography>
                    <TextField
                      select
                      value={rowsPerPage}
                      onChange={handleChangeRowsPerPage}
                      size="small"
                      sx={{ width: 80 }}
                    >
                      <MenuItem value={10}>10</MenuItem>
                      <MenuItem value={25}>25</MenuItem>
                      <MenuItem value={50}>50</MenuItem>
                      <MenuItem value={100}>100</MenuItem>
                    </TextField>
                    <IconButton onClick={() => setPage(0)} disabled={page === 0}>
                      <FirstPage />
                    </IconButton>
                    <IconButton onClick={() => setPage(prev => Math.max(0, prev - 1))} disabled={page === 0}>
                      <KeyboardArrowLeft />
                    </IconButton>
                    <Typography variant="body2" color="text.secondary">
                      Page {page + 1} of {Math.ceil(totalRecords / rowsPerPage) || 1}
                    </Typography>
                    <IconButton onClick={() => setPage(prev => Math.min(Math.ceil(totalRecords / rowsPerPage) - 1, prev + 1))} disabled={page >= Math.ceil(totalRecords / rowsPerPage) - 1}>
                      <KeyboardArrowRight />
                    </IconButton>
                    <IconButton onClick={() => setPage(Math.ceil(totalRecords / rowsPerPage) - 1)} disabled={page >= Math.ceil(totalRecords / rowsPerPage) - 1}>
                      <LastPage />
                    </IconButton>
                    <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
                      Jump to Page:
                    </Typography>
                    <TextField
                      type="number"
                      value={page + 1}
                      onChange={handleJumpToPage}
                      size="small"
                      sx={{ width: 60 }}
                      inputProps={{ min: 1, max: Math.ceil(totalRecords / rowsPerPage) || 1 }}
                    />
                  </Box>
                </Box>
          </CardContent>
        </Card>
      )}
    </Box>
  );
};

export default EntityPage;
