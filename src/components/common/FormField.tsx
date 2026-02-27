import { TextField, MenuItem } from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';

interface FormFieldProps {
  name: string;
  label: string;
  type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'date' | 'select' | 'textarea';
  value: any;
  onChange: (value: any) => void;
  error?: string;
  required?: boolean;
  fullWidth?: boolean;
  options?: { value: string; label: string }[];
  multiline?: boolean;
  rows?: number;
  disabled?: boolean;
  placeholder?: string;
  helperText?: string;
}

export default function FormField({
  name,
  label,
  type = 'text',
  value,
  onChange,
  error,
  required = false,
  fullWidth = true,
  options,
  multiline = false,
  rows = 4,
  disabled = false,
  placeholder,
  helperText,
}: FormFieldProps) {
  if (type === 'date') {
    return (
      <LocalizationProvider dateAdapter={AdapterDateFns}>
        <DatePicker
          label={label}
          value={value || null}
          onChange={(newValue) => onChange(newValue)}
          disabled={disabled}
          slotProps={{
            textField: {
              fullWidth,
              required,
              error: !!error,
              helperText: error || helperText,
              name,
            },
          }}
        />
      </LocalizationProvider>
    );
  }

  if (type === 'select') {
    return (
      <TextField
        name={name}
        label={label}
        select
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        fullWidth={fullWidth}
        required={required}
        error={!!error}
        helperText={error || helperText}
        disabled={disabled}
      >
        {options?.map((option) => (
          <MenuItem key={option.value} value={option.value}>
            {option.label}
          </MenuItem>
        ))}
      </TextField>
    );
  }

  if (type === 'textarea') {
    return (
      <TextField
        name={name}
        label={label}
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        fullWidth={fullWidth}
        required={required}
        error={!!error}
        helperText={error || helperText}
        multiline
        rows={rows}
        disabled={disabled}
        placeholder={placeholder}
      />
    );
  }

  return (
    <TextField
      name={name}
      label={label}
      type={type}
      value={value || ''}
      onChange={(e) => onChange(e.target.value)}
      fullWidth={fullWidth}
      required={required}
      error={!!error}
      helperText={error || helperText}
      disabled={disabled}
      placeholder={placeholder}
      multiline={multiline}
      rows={rows}
    />
  );
}

