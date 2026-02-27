import { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  TextField,
  MenuItem,
  Button,
} from '@mui/material';
import { Download, Visibility } from '@mui/icons-material';

const ProductBrochuresPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('');

  const brochures = [
    {
      id: '1',
      title: 'Product A Brochure',
      category: 'Electronics',
      fileType: 'PDF',
      size: '2.5 MB',
      uploadDate: '2024-01-10',
    },
    {
      id: '2',
      title: 'Product B Brochure',
      category: 'Appliances',
      fileType: 'PDF',
      size: '3.2 MB',
      uploadDate: '2024-01-08',
    },
    {
      id: '3',
      title: 'Product C Brochure',
      category: 'Electronics',
      fileType: 'PDF',
      size: '2.8 MB',
      uploadDate: '2024-01-12',
    },
    {
      id: '4',
      title: 'Product D Brochure',
      category: 'Appliances',
      fileType: 'PDF',
      size: '3.5 MB',
      uploadDate: '2024-01-05',
    },
    {
      id: '5',
      title: 'Product E Brochure',
      category: 'Electronics',
      fileType: 'PDF',
      size: '2.1 MB',
      uploadDate: '2024-01-15',
    },
    {
      id: '6',
      title: 'Product F Brochure',
      category: 'Appliances',
      fileType: 'PDF',
      size: '3.8 MB',
      uploadDate: '2024-01-03',
    },
    {
      id: '7',
      title: 'Product G Brochure',
      category: 'Electronics',
      fileType: 'PDF',
      size: '2.9 MB',
      uploadDate: '2024-01-11',
    },
    {
      id: '8',
      title: 'Product H Brochure',
      category: 'Appliances',
      fileType: 'PDF',
      size: '3.1 MB',
      uploadDate: '2024-01-09',
    },
    {
      id: '9',
      title: 'Product I Brochure',
      category: 'Electronics',
      fileType: 'PDF',
      size: '2.4 MB',
      uploadDate: '2024-01-13',
    },
    {
      id: '10',
      title: 'Product J Brochure',
      category: 'Appliances',
      fileType: 'PDF',
      size: '3.6 MB',
      uploadDate: '2024-01-07',
    },
  ];

  return (
    <Box>
      <Box sx={{ mb: 2, pt: 1 }}>
        <Typography variant="h5" component="h1" sx={{ fontWeight: 700, mb: 0.25, letterSpacing: '-0.01em', fontSize: '1.25rem' }}>
          Product Brochures
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.875rem' }}>
          Access product brochures and marketing materials
        </Typography>
      </Box>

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
          <TextField
            fullWidth
            select
            label="Category"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            size="small"
            sx={{ maxWidth: 300 }}
          >
            <MenuItem value="">All Categories</MenuItem>
            <MenuItem value="electronics">Electronics</MenuItem>
            <MenuItem value="appliances">Appliances</MenuItem>
          </TextField>
        </CardContent>
      </Card>

      <Grid container spacing={2}>
        {brochures.map((brochure) => (
          <Grid item xs={12} sm={6} md={4} key={brochure.id}>
            <Card
              elevation={0}
              sx={{
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: 1,
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                backgroundColor: '#ffffff',
                boxShadow: '0 0.25rem 0.375rem -0.0625rem rgba(0, 0, 0, 0.1), 0 0.125rem 0.25rem -0.0625rem rgba(0, 0, 0, 0.06)',
              }}
            >
              <CardContent sx={{ flex: 1 }}>
                <Typography variant="h6" sx={{ fontWeight: 600, color: '#344767', mb: 1 }}>
                  {brochure.title}
                </Typography>
                <Typography variant="body2" sx={{ color: '#8392ab', mb: 1 }}>
                  Category: {brochure.category}
                </Typography>
                <Typography variant="body2" sx={{ color: '#8392ab', mb: 1 }}>
                  {brochure.fileType} • {brochure.size}
                </Typography>
                <Typography variant="caption" sx={{ color: '#8392ab' }}>
                  Uploaded: {brochure.uploadDate}
                </Typography>
              </CardContent>
              <Box sx={{ p: 2, pt: 0, display: 'flex', gap: 1 }}>
                <Button
                  variant="outlined"
                  size="small"
                  startIcon={<Visibility />}
                  sx={{ textTransform: 'none', flex: 1 }}
                >
                  View
                </Button>
                <Button
                  variant="contained"
                  size="small"
                  startIcon={<Download />}
                  sx={{
                    bgcolor: '#5e72e4',
                    '&:hover': { bgcolor: '#4c63d2' },
                    textTransform: 'none',
                    flex: 1,
                  }}
                >
                  Download
                </Button>
              </Box>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default ProductBrochuresPage;

