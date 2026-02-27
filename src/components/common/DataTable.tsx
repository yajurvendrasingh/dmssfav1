import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TablePagination,
  Box,
  IconButton,
  Tooltip,
  Typography,
} from '@mui/material';
import { useState } from 'react';
import { Visibility, Edit, Delete } from '@mui/icons-material';

interface Column {
  id: string;
  label: string;
  minWidth?: number;
  align?: 'right' | 'left' | 'center';
  format?: (value: any, row?: any, index?: number) => any;
}

interface DataTableProps {
  columns: Column[];
  rows: any[];
  onView?: (row: any) => void;
  onEdit?: (row: any) => void;
  onDelete?: (row: any) => void;
  page?: number;
  rowsPerPage?: number;
  onPageChange?: (page: number) => void;
  onRowsPerPageChange?: (rowsPerPage: number) => void;
  totalRows?: number;
}

export default function DataTable({
  columns,
  rows,
  onView,
  onEdit,
  onDelete,
  page = 0,
  rowsPerPage = 10,
  onPageChange,
  onRowsPerPageChange,
  totalRows,
}: DataTableProps) {
  const [localPage, setLocalPage] = useState(page);
  const [localRowsPerPage, setLocalRowsPerPage] = useState(rowsPerPage);

  const handleChangePage = (_event: unknown, newPage: number) => {
    setLocalPage(newPage);
    if (onPageChange) {
      onPageChange(newPage);
    }
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newRowsPerPage = parseInt(event.target.value, 10);
    setLocalRowsPerPage(newRowsPerPage);
    setLocalPage(0);
    if (onRowsPerPageChange) {
      onRowsPerPageChange(newRowsPerPage);
    }
  };

  const currentPage = onPageChange !== undefined ? page : localPage;
  const currentRowsPerPage = onRowsPerPageChange !== undefined ? rowsPerPage : localRowsPerPage;
  const displayRows = totalRows !== undefined ? rows : rows.slice(currentPage * currentRowsPerPage, currentPage * currentRowsPerPage + currentRowsPerPage);
  const totalCount = totalRows !== undefined ? totalRows : rows.length;

  return (
    <Paper 
      elevation={0}
      sx={{ 
        width: '100%', 
        overflow: 'auto',
        border: 'none',
        borderRadius: 2,
        boxShadow: '0 0.25rem 0.375rem -0.0625rem rgba(0, 0, 0, 0.1), 0 0.125rem 0.25rem -0.0625rem rgba(0, 0, 0, 0.06)',
        backgroundColor: '#ffffff',
      }}
    >
      <TableContainer sx={{ maxHeight: 440, backgroundColor: '#ffffff', overflowX: 'auto' }}>
        <Table stickyHeader aria-label="sticky table" sx={{ backgroundColor: '#ffffff', minWidth: 650 }}>
          <TableHead>
            <TableRow>
              {columns.map((column) => (
                <TableCell
                  key={column.id}
                  align={column.align}
                  sx={{ 
                    minWidth: column.minWidth, 
                    fontWeight: 600,
                    bgcolor: '#f8f9fa',
                    color: '#8392ab',
                    fontSize: '0.75rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px',
                    borderBottom: '1px solid #dee2e6',
                  }}
                >
                  {column.label}
                </TableCell>
              ))}
              {(onView || onEdit || onDelete) && (
                <TableCell 
                  align="center" 
                  sx={{ 
                    minWidth: 120, 
                    fontWeight: 600,
                    bgcolor: '#f8f9fa',
                    color: '#8392ab',
                    fontSize: '0.75rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px',
                    borderBottom: '1px solid #dee2e6',
                  }}
                >
                  Actions
                </TableCell>
              )}
            </TableRow>
          </TableHead>
          <TableBody>
            {displayRows.length === 0 ? (
              <TableRow>
                <TableCell 
                  colSpan={columns.length + (onView || onEdit || onDelete ? 1 : 0)} 
                  align="center"
                  sx={{ py: 6 }}
                >
                  <Typography variant="body2" color="text.secondary">
                    No data available
                  </Typography>
                </TableCell>
              </TableRow>
            ) : (
              displayRows.map((row, index) => (
                <TableRow 
                  hover 
                  role="checkbox" 
                  tabIndex={-1} 
                  key={row.id || index}
                  sx={{
                    '&:hover': {
                      bgcolor: '#f8f9fa',
                    },
                    transition: 'background-color 0.15s ease',
                    '&:last-child td': {
                      borderBottom: 'none',
                    },
                  }}
                >
                  {columns.map((column) => {
                    const value = row[column.id];
                    return (
                      <TableCell key={column.id} align={column.align} sx={{ py: 1.5, fontSize: '0.875rem', color: '#344767', borderBottom: '1px solid #dee2e6' }}>
                        {column.format ? column.format(value, row, index) : value}
                      </TableCell>
                    );
                  })}
                  {(onView || onEdit || onDelete) && (
                    <TableCell align="center" sx={{ py: 1.5, fontSize: '0.875rem', borderBottom: '1px solid #dee2e6' }}>
                      <Box sx={{ display: 'flex', gap: 0.5, justifyContent: 'center' }}>
                        {onView && (
                          <Tooltip title="View">
                            <IconButton 
                              size="small" 
                              onClick={() => onView(row)}
                              sx={{
                                color: '#5e72e4',
                                '&:hover': {
                                  bgcolor: 'rgba(94, 114, 228, 0.08)',
                                },
                              }}
                            >
                              <Visibility fontSize="small" />
                            </IconButton>
                          </Tooltip>
                        )}
                        {onEdit && (
                          <Tooltip title="Edit">
                            <IconButton 
                              size="small" 
                              onClick={() => onEdit(row)}
                              sx={{
                                color: '#11cdef',
                                '&:hover': {
                                  bgcolor: 'rgba(17, 205, 239, 0.08)',
                                },
                              }}
                            >
                              <Edit fontSize="small" />
                            </IconButton>
                          </Tooltip>
                        )}
                        {onDelete && (
                          <Tooltip title="Delete">
                            <IconButton 
                              size="small" 
                              onClick={() => onDelete(row)} 
                              sx={{
                                color: '#f5365c',
                                '&:hover': {
                                  bgcolor: 'rgba(245, 54, 92, 0.08)',
                                },
                              }}
                            >
                              <Delete fontSize="small" />
                            </IconButton>
                          </Tooltip>
                        )}
                      </Box>
                    </TableCell>
                  )}
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination
        rowsPerPageOptions={[10, 25, 100]}
        component="div"
        count={totalCount}
        rowsPerPage={currentRowsPerPage}
        page={currentPage}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        sx={{
          borderTop: '1px solid #dee2e6',
          '& .MuiTablePagination-toolbar': {
            fontSize: '0.875rem',
            color: '#344767',
          },
          '& .MuiTablePagination-selectLabel, & .MuiTablePagination-displayedRows': {
            fontSize: '0.875rem',
            color: '#344767',
          },
        }}
      />
    </Paper>
  );
}

