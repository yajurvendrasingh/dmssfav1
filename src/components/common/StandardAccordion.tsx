import { ReactNode } from 'react';
import { Accordion, AccordionSummary, AccordionDetails, Typography, Box } from '@mui/material';
import { ExpandMore } from '@mui/icons-material';
import { DESIGN_CONSTANTS } from '../../constants/design';

interface StandardAccordionProps {
  expanded: boolean;
  onChange: (event: React.SyntheticEvent, isExpanded: boolean) => void;
  title: string;
  icon?: ReactNode;
  children: ReactNode;
  sx?: object;
}

/**
 * StandardAccordion - Standardized accordion component
 * 
 * Usage:
 * <StandardAccordion 
 *   expanded={isExpanded}
 *   onChange={handleChange}
 *   title="Accordion Title"
 *   icon={<Add />}
 * >
 *   Content here
 * </StandardAccordion>
 */
const StandardAccordion = ({ 
  expanded, 
  onChange, 
  title, 
  icon,
  children,
  sx 
}: StandardAccordionProps) => {
  return (
    <Accordion
      expanded={expanded}
      onChange={onChange}
      sx={{
        mb: expanded ? DESIGN_CONSTANTS.spacing.card : DESIGN_CONSTANTS.spacing.card,
        border: '1px solid',
        borderColor: expanded ? DESIGN_CONSTANTS.colors.primary : DESIGN_CONSTANTS.colors.border,
        borderRadius: DESIGN_CONSTANTS.borderRadius.small,
        boxShadow: expanded ? '0 0 0 2px rgba(94, 114, 228, 0.2)' : 'none',
        '&:before': {
          display: 'none',
        },
        ...sx,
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
            bgcolor: expanded ? 'rgba(94, 114, 228, 0.04)' : 'transparent',
          },
          '&:hover': {
            bgcolor: 'rgba(94, 114, 228, 0.04)',
          },
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          {icon && (
            <Box
              sx={{
                fontSize: 20,
                color: expanded ? DESIGN_CONSTANTS.colors.primary : DESIGN_CONSTANTS.colors.textSecondary,
              }}
            >
              {icon}
            </Box>
          )}
          <Typography
            variant="body1"
            sx={{
              fontWeight: 600,
              fontSize: '0.875rem',
              color: expanded ? DESIGN_CONSTANTS.colors.primary : DESIGN_CONSTANTS.colors.textPrimary,
            }}
          >
            {title}
          </Typography>
        </Box>
      </AccordionSummary>
      <AccordionDetails sx={{ p: 0 }}>
        {children}
      </AccordionDetails>
    </Accordion>
  );
};

export default StandardAccordion;
