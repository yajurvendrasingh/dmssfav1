import { Box, Typography, Card, CardContent } from '@mui/material';
import { Business as AgencyIcon } from '@mui/icons-material';

const AgencyPage = () => {
  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" sx={{ fontWeight: 700, mb: 0.5, letterSpacing: '-0.01em' }}>
          Agency
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Manage agencies
        </Typography>
      </Box>
      <Card elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 3 }}>
        <CardContent sx={{ p: 4, textAlign: 'center' }}>
          <AgencyIcon sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
          <Typography variant="h6" sx={{ mb: 1, fontWeight: 600 }}>
            Agency Management
          </Typography>
          <Typography variant="body2" color="text.secondary">
            This page is under development.
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
};

export default AgencyPage;

