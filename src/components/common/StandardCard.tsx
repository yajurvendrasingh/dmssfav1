import { ReactNode } from 'react';
import { Card, CardContent, CardProps } from '@mui/material';
import { DESIGN_CONSTANTS } from '../../constants/design';

interface StandardCardProps extends Omit<CardProps, 'sx' | 'variant'> {
  children: ReactNode;
  padding?: 'standard' | 'large' | 'xlarge';
  cardVariant?: 'default' | 'bordered' | 'elevated';
  sx?: CardProps['sx'];
}

/**
 * StandardCard - Standardized card component with consistent styling
 * 
 * Usage:
 * <StandardCard>
 *   Content here
 * </StandardCard>
 * 
 * <StandardCard padding="large" variant="bordered">
 *   Content here
 * </StandardCard>
 */
const StandardCard = ({ 
  children, 
  padding = 'standard',
  cardVariant = 'default',
  sx,
  ...props 
}: StandardCardProps) => {
  const paddingMap = {
    standard: DESIGN_CONSTANTS.padding.card,
    large: DESIGN_CONSTANTS.padding.cardLarge,
    xlarge: DESIGN_CONSTANTS.padding.cardXLarge,
  };

  const variantStyles = {
    default: {
      border: 'none',
      backgroundColor: DESIGN_CONSTANTS.colors.background,
      boxShadow: DESIGN_CONSTANTS.shadows.card,
    },
    bordered: {
      border: '1px solid',
      borderColor: DESIGN_CONSTANTS.colors.border,
      borderRadius: DESIGN_CONSTANTS.borderRadius.small,
      backgroundColor: DESIGN_CONSTANTS.colors.background,
      boxShadow: DESIGN_CONSTANTS.shadows.card,
    },
    elevated: {
      border: 'none',
      backgroundColor: DESIGN_CONSTANTS.colors.background,
      boxShadow: DESIGN_CONSTANTS.shadows.cardElevated,
    },
  };

  return (
    <Card
      elevation={0}
      sx={{
        borderRadius: DESIGN_CONSTANTS.borderRadius.small,
        ...variantStyles[cardVariant],
        transition: DESIGN_CONSTANTS.transitions.default,
        ...sx,
      }}
      {...props}
    >
      <CardContent sx={{ p: paddingMap[padding], '&:last-child': { pb: paddingMap[padding] } }}>
        {children}
      </CardContent>
    </Card>
  );
};

export default StandardCard;
