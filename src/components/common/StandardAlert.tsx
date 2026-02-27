import { Alert, AlertProps } from '@mui/material';
import { DESIGN_CONSTANTS } from '../../constants/design';

interface StandardAlertProps extends AlertProps {
  sx?: AlertProps['sx'];
}

/**
 * StandardAlert - Standardized alert component
 * 
 * Usage:
 * <StandardAlert severity="success">Success message</StandardAlert>
 */
const StandardAlert = ({ sx, ...props }: StandardAlertProps) => {
  return (
    <Alert
      sx={{
        mb: DESIGN_CONSTANTS.spacing.section,
        borderRadius: DESIGN_CONSTANTS.borderRadius.medium,
        ...sx,
      }}
      {...props}
    />
  );
};

export default StandardAlert;
