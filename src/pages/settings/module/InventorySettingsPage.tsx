import { Box, Typography, Card, CardContent } from '@mui/material';
import { Inventory2 as InventoryIcon } from '@mui/icons-material';

const InventorySettingsPage = () => {
  return (
    <Box>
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
        <CardContent sx={{ p: 2.5, textAlign: 'center' }}>
          <InventoryIcon sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
          <Typography variant="h6" sx={{ mb: 1, fontWeight: 600 }}>
            Inventory Module Settings
          </Typography>
          <Typography variant="body2" color="text.secondary">
            This page is under development.
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
};

export default InventorySettingsPage;

