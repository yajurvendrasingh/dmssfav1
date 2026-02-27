import { Box, Typography, Card, CardContent } from '@mui/material';
import { Adjust as AdjustmentIcon } from '@mui/icons-material';

const StockAdjustmentReportPage = () => {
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
        <CardContent sx={{ p: 3, textAlign: 'center' }}>
          <AdjustmentIcon sx={{ fontSize: 48, color: 'text.secondary', mb: 1.5 }} />
          <Typography variant="h6" sx={{ mb: 1, fontWeight: 600, color: '#344767' }}>
            Stock Adjustment Report
          </Typography>
          <Typography variant="body2" color="text.secondary">
            This report is under development.
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
};

export default StockAdjustmentReportPage;

