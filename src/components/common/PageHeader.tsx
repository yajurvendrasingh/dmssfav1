import { ReactNode } from 'react';
import { Box, Typography } from '@mui/material';
import { DESIGN_CONSTANTS } from '../../constants/design';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  action?: ReactNode;
  sx?: object;
}

/**
 * PageHeader - Standardized page header component
 * 
 * Usage:
 * <PageHeader 
 *   title="Page Title" 
 *   subtitle="Page description"
 * />
 */
const PageHeader = ({ title, subtitle, action, sx }: PageHeaderProps) => {
  return (
    <Box 
      sx={{ 
        mb: DESIGN_CONSTANTS.spacing.pageHeader, 
        pt: 1,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        ...sx 
      }}
    >
      <Box>
        <Typography 
          variant="h5" 
          component="h1" 
          sx={DESIGN_CONSTANTS.typography.pageTitle}
        >
          {title}
        </Typography>
        {subtitle && (
          <Typography 
            variant="body2" 
            sx={DESIGN_CONSTANTS.typography.pageSubtitle}
          >
            {subtitle}
          </Typography>
        )}
      </Box>
      {action && <Box>{action}</Box>}
    </Box>
  );
};

export default PageHeader;
