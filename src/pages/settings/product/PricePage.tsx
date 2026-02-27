import { Box, Typography, Card, CardContent } from '@mui/material';
import { AttachMoney as PriceIcon } from '@mui/icons-material';

const PricePage = () => {
  return (
    <Box>
      <Card
        elevation={0}
        sx={{
          border: '1px solid',
          borderColor: 'divider',
          borderRadius: 2,
          backgroundColor: '#ffffff',
          boxShadow: '0 0.25rem 0.375rem -0.0625rem rgba(0, 0, 0, 0.1), 0 0.125rem 0.25rem -0.0625rem rgba(0, 0, 0, 0.06)',
        }}
      >
        <CardContent sx={{ p: 4, textAlign: 'center' }}>
          <PriceIcon sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
          <Typography variant="h6" sx={{ mb: 1, fontWeight: 600, color: '#344767' }}>
            Price List
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Pricing module will be discussed and finalized later.
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
};

export default PricePage;
