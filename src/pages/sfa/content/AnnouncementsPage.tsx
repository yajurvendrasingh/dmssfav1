import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Chip,
} from '@mui/material';
import { Notifications } from '@mui/icons-material';

const AnnouncementsPage = () => {
  const announcements = [
    {
      id: '1',
      title: 'New Product Launch',
      content: 'We are excited to announce the launch of our new product line. Contact your sales manager for more details.',
      priority: 'High',
      publishDate: '2024-01-15',
      expiryDate: '2024-02-15',
    },
    {
      id: '2',
      title: 'Monthly Sales Target Update',
      content: 'The monthly sales targets have been updated. Please review your targets in the dashboard.',
      priority: 'Medium',
      publishDate: '2024-01-10',
      expiryDate: '2024-01-31',
    },
    {
      id: '3',
      title: 'Q1 Sales Incentive Program',
      content: 'New incentive program for Q1 2024. Top performers will receive additional bonuses. Check the details in your email.',
      priority: 'High',
      publishDate: '2024-01-12',
      expiryDate: '2024-03-31',
    },
    {
      id: '4',
      title: 'Training Session Schedule',
      content: 'Product training sessions will be conducted next week. Please register through the portal.',
      priority: 'Medium',
      publishDate: '2024-01-14',
      expiryDate: '2024-01-28',
    },
    {
      id: '5',
      title: 'Price Revision Notice',
      content: 'Effective from February 1st, 2024, new pricing will be applicable. Updated price list available in the portal.',
      priority: 'High',
      publishDate: '2024-01-16',
      expiryDate: '2024-02-15',
    },
    {
      id: '6',
      title: 'Holiday Schedule Update',
      content: 'Please note the updated holiday schedule for the month. Plan your visits accordingly.',
      priority: 'Low',
      publishDate: '2024-01-11',
      expiryDate: '2024-01-31',
    },
    {
      id: '7',
      title: 'New Marketing Materials Available',
      content: 'New brochures and promotional materials are now available in the Content section. Download and use them for your presentations.',
      priority: 'Medium',
      publishDate: '2024-01-13',
      expiryDate: '2024-02-13',
    },
    {
      id: '8',
      title: 'Customer Feedback Program',
      content: 'We are launching a new customer feedback program. Please collect feedback during your visits and submit through the app.',
      priority: 'Medium',
      publishDate: '2024-01-17',
      expiryDate: '2024-02-17',
    },
    {
      id: '9',
      title: 'System Maintenance Notice',
      content: 'The system will be under maintenance on January 20th from 10 PM to 2 AM. Plan your work accordingly.',
      priority: 'High',
      publishDate: '2024-01-18',
      expiryDate: '2024-01-21',
    },
    {
      id: '10',
      title: 'Team Meeting Reminder',
      content: 'Monthly team meeting scheduled for January 25th at 3 PM. All team members are required to attend.',
      priority: 'Medium',
      publishDate: '2024-01-19',
      expiryDate: '2024-01-26',
    },
  ];

  return (
    <Box>
      <Box sx={{ mb: 2, pt: 1 }}>
        <Typography variant="h5" component="h1" sx={{ fontWeight: 700, mb: 0.25, letterSpacing: '-0.01em', fontSize: '1.25rem' }}>
          Announcements
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.875rem' }}>
          View important announcements and updates
        </Typography>
      </Box>

      <Grid container spacing={2}>
        {announcements.map((announcement) => (
          <Grid item xs={12} key={announcement.id}>
            <Card
              elevation={0}
              sx={{
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: 1,
                borderLeft: `4px solid ${
                  announcement.priority === 'High' ? '#f5365c' : '#fb6340'
                }`,
                backgroundColor: '#ffffff',
                boxShadow: '0 0.25rem 0.375rem -0.0625rem rgba(0, 0, 0, 0.1), 0 0.125rem 0.25rem -0.0625rem rgba(0, 0, 0, 0.06)',
              }}
            >
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Notifications sx={{ color: '#5e72e4' }} />
                    <Typography variant="h6" sx={{ fontWeight: 600, color: '#344767' }}>
                      {announcement.title}
                    </Typography>
                  </Box>
                  <Chip
                    label={announcement.priority}
                    color={announcement.priority === 'High' ? 'error' : 'warning'}
                    size="small"
                  />
                </Box>
                <Typography variant="body1" sx={{ color: '#344767', mb: 2 }}>
                  {announcement.content}
                </Typography>
                <Box sx={{ display: 'flex', gap: 2 }}>
                  <Typography variant="caption" sx={{ color: '#8392ab' }}>
                    Published: {announcement.publishDate}
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#8392ab' }}>
                    Expires: {announcement.expiryDate}
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default AnnouncementsPage;

