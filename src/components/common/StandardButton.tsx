import { Button, ButtonProps } from '@mui/material';
import { DESIGN_CONSTANTS } from '../../constants/design';

interface StandardButtonProps extends Omit<ButtonProps, 'variant'> {
  buttonVariant?: 'primary' | 'secondary' | 'outline';
}

/**
 * StandardButton - Standardized button component
 * 
 * Usage:
 * <StandardButton variant="primary">Click Me</StandardButton>
 */
const StandardButton = ({ 
  buttonVariant = 'primary',
  sx,
  children,
  ...props 
}: StandardButtonProps) => {
  const variantStyles = {
    primary: {
      bgcolor: DESIGN_CONSTANTS.colors.primary,
      color: '#ffffff',
      '&:hover': {
        bgcolor: DESIGN_CONSTANTS.colors.primaryHover,
      },
    },
    secondary: {
      bgcolor: '#8392ab',
      color: '#ffffff',
      '&:hover': {
        bgcolor: '#67748e',
      },
    },
    outline: {
      borderColor: DESIGN_CONSTANTS.colors.border,
      color: DESIGN_CONSTANTS.colors.textPrimary,
      '&:hover': {
        borderColor: DESIGN_CONSTANTS.colors.primary,
        bgcolor: 'rgba(94, 114, 228, 0.04)',
      },
    },
  };

  return (
    <Button
      variant={buttonVariant === 'outline' ? 'outlined' : 'contained'}
      sx={{
        textTransform: 'none',
        borderRadius: DESIGN_CONSTANTS.borderRadius.small,
        fontWeight: 600,
        ...variantStyles[buttonVariant],
        ...sx,
      }}
      {...props}
    >
      {children}
    </Button>
  );
};

export default StandardButton;
