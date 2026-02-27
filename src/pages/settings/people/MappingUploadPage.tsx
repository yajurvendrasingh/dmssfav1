import { Box, Typography, Card, CardContent } from '@mui/material';
import { CloudUpload as UploadIcon } from '@mui/icons-material';

const MappingUploadPage = () => {
  return (
    <Box>
      <Card elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 3 }}>
        <CardContent sx={{ p: 4, textAlign: 'center' }}>
          <UploadIcon sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
          <Typography variant="h6" sx={{ mb: 1, fontWeight: 600 }}>
            Mapping Upload
          </Typography>
          <Typography variant="body2" color="text.secondary">
            This page is under development.
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
};

export default MappingUploadPage;

