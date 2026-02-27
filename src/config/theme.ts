import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#5e72e4', // Argon Dashboard Pro primary blue
      light: '#7889e8',
      dark: '#4c63d2',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#8392ab', // Argon Dashboard Pro secondary gray
      light: '#9aa5b8',
      dark: '#6b7a95',
      contrastText: '#ffffff',
    },
    background: {
      default: '#f4f5f7', // Argon Dashboard Pro background
      paper: '#ffffff',
    },
    text: {
      primary: '#344767', // Argon Dashboard Pro text primary
      secondary: '#67748e', // Argon Dashboard Pro text secondary
    },
    success: {
      main: '#2dce89', // Argon Dashboard Pro success green
      light: '#4dd99f',
      dark: '#1aae6f',
    },
    warning: {
      main: '#fb6340', // Argon Dashboard Pro warning orange
      light: '#fc8266',
      dark: '#e94e2a',
    },
    error: {
      main: '#f5365c', // Argon Dashboard Pro error red
      light: '#f75d7d',
      dark: '#d91e45',
    },
    info: {
      main: '#11cdef', // Argon Dashboard Pro info cyan
      light: '#3dd5f3',
      dark: '#0da5c0',
    },
  },
  typography: {
    fontFamily: '"Open Sans", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontSize: '2.5rem',
      fontWeight: 700,
      lineHeight: 1.2,
      letterSpacing: '-0.02em',
    },
    h2: {
      fontSize: '2rem',
      fontWeight: 700,
      lineHeight: 1.3,
      letterSpacing: '-0.01em',
    },
    h3: {
      fontSize: '1.75rem',
      fontWeight: 600,
      lineHeight: 1.4,
    },
    h4: {
      fontSize: '1.5rem',
      fontWeight: 600,
      lineHeight: 1.4,
    },
    h5: {
      fontSize: '1.25rem',
      fontWeight: 600,
      lineHeight: 1.5,
    },
    h6: {
      fontSize: '1rem',
      fontWeight: 600,
      lineHeight: 1.5,
    },
    body1: {
      fontSize: '1rem',
      lineHeight: 1.6,
    },
    body2: {
      fontSize: '0.875rem',
      lineHeight: 1.6,
    },
    button: {
      textTransform: 'none',
      fontWeight: 600,
      letterSpacing: '0.01em',
    },
  },
  shape: {
    borderRadius: 8, // Argon Dashboard Pro uses 8px border radius
  },
  shadows: [
    'none',
    '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
    '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
    '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
    '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
  ],
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: 8,
          padding: '10px 24px',
          fontWeight: 600,
          fontSize: '0.875rem',
          boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
          transition: 'all 0.15s ease',
          '&:hover': {
            boxShadow: '0 7px 14px rgba(0, 0, 0, 0.1)',
            transform: 'translateY(-1px)',
          },
        },
        contained: {
          background: 'linear-gradient(87deg, #5e72e4 0, #825ee4 100%)',
          color: '#ffffff',
          '&:hover': {
            background: 'linear-gradient(87deg, #4c63d2 0, #6f4cd2 100%)',
          },
        },
        outlined: {
          borderColor: '#dee2e6',
          color: '#5e72e4',
          '&:hover': {
            borderColor: '#5e72e4',
            backgroundColor: 'rgba(94, 114, 228, 0.04)',
          },
        },
        text: {
          color: '#5e72e4',
          '&:hover': {
            backgroundColor: 'rgba(94, 114, 228, 0.04)',
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          boxShadow: '0 0.25rem 0.375rem -0.0625rem rgba(0, 0, 0, 0.1), 0 0.125rem 0.25rem -0.0625rem rgba(0, 0, 0, 0.06)',
        },
        elevation1: {
          boxShadow: '0 0.25rem 0.375rem -0.0625rem rgba(0, 0, 0, 0.1), 0 0.125rem 0.25rem -0.0625rem rgba(0, 0, 0, 0.06)',
        },
        elevation2: {
          boxShadow: '0 0.3125rem 0.625rem -0.0625rem rgba(0, 0, 0, 0.12), 0 0.125rem 0.25rem -0.0625rem rgba(0, 0, 0, 0.07)',
        },
        elevation3: {
          boxShadow: '0 0.5rem 0.9375rem -0.1875rem rgba(0, 0, 0, 0.15), 0 0.25rem 0.375rem -0.125rem rgba(0, 0, 0, 0.1)',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          boxShadow: '0 0.25rem 0.375rem -0.0625rem rgba(0, 0, 0, 0.1), 0 0.125rem 0.25rem -0.0625rem rgba(0, 0, 0, 0.06)',
          border: 'none',
          transition: 'all 0.15s ease',
          '&:hover': {
            boxShadow: '0 0.3125rem 0.625rem -0.0625rem rgba(0, 0, 0, 0.12), 0 0.125rem 0.25rem -0.0625rem rgba(0, 0, 0, 0.07)',
          },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 8,
            backgroundColor: '#ffffff',
            fontSize: '0.875rem',
            transition: 'all 0.15s ease',
            '& fieldset': {
              borderColor: '#dee2e6',
            },
            '&:hover fieldset': {
              borderColor: '#adb5bd',
            },
            '&.Mui-focused': {
              backgroundColor: '#ffffff',
              '& fieldset': {
                borderColor: '#5e72e4',
                borderWidth: '1px',
              },
            },
          },
          '& .MuiInputLabel-root': {
            fontSize: '0.875rem',
            color: '#67748e',
            '&.Mui-focused': {
              color: '#5e72e4',
            },
          },
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          background: '#ffffff',
          color: '#344767',
          boxShadow: '0 0.25rem 0.375rem -0.0625rem rgba(0, 0, 0, 0.1), 0 0.125rem 0.25rem -0.0625rem rgba(0, 0, 0, 0.06)',
          borderBottom: '1px solid #dee2e6',
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          borderRight: '1px solid #dee2e6',
          background: '#ffffff',
          boxShadow: '0 0.25rem 0.375rem -0.0625rem rgba(0, 0, 0, 0.1), 0 0.125rem 0.25rem -0.0625rem rgba(0, 0, 0, 0.06)',
        },
      },
    },
    MuiListItemButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          margin: '2px 8px',
          padding: '8px 16px',
          transition: 'all 0.15s ease',
          '&:hover': {
            backgroundColor: 'rgba(94, 114, 228, 0.08)',
            color: '#5e72e4',
          },
          '&.Mui-selected': {
            backgroundColor: 'rgba(94, 114, 228, 0.1)',
            color: '#5e72e4',
            fontWeight: 600,
            '&:hover': {
              backgroundColor: 'rgba(94, 114, 228, 0.15)',
            },
            '& .MuiListItemIcon-root': {
              color: '#5e72e4',
            },
          },
        },
      },
    },
    MuiListItemIcon: {
      styleOverrides: {
        root: {
          minWidth: 40,
          color: '#8392ab',
        },
      },
    },
    MuiListItemText: {
      styleOverrides: {
        primary: {
          fontSize: '0.875rem',
          fontWeight: 400,
          color: '#344767',
        },
      },
    },
    MuiTableHead: {
      styleOverrides: {
        root: {
          backgroundColor: '#f8f9fa',
          '& .MuiTableCell-head': {
            fontSize: '0.75rem',
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
            color: '#8392ab',
            borderBottom: '1px solid #dee2e6',
          },
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          borderBottom: '1px solid #dee2e6',
          fontSize: '0.875rem',
          padding: '12px 16px',
        },
      },
    },
    MuiTableRow: {
      styleOverrides: {
        root: {
          '&:hover': {
            backgroundColor: '#f8f9fa',
          },
          '&:last-child td': {
            borderBottom: 'none',
          },
        },
      },
    },
  },
});

export default theme;
