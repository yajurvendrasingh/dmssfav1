import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import * as yup from 'yup';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  TextField,
  MenuItem,
  Grid,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Alert,
  CircularProgress,
} from '@mui/material';
import { Add, Delete, Save, Send } from '@mui/icons-material';
import { getRetailers, getProducts, getSKUsByProduct, getSKUPrice, getCustomerCreditStatus, checkDuplicateOrder } from '../../../services/dmsApi';
import { createFieldOrder, submitFieldOrderToDMS, FieldOrder } from '../../../services/sfaApi';
import { Retailer, SKU } from '../../../types';

// Product type for SFA (from DMS)
interface Product {
  id: string;
  name: string;
  code: string;
  brand?: string;
  category?: string;
}

const validationSchema = yup.object({
  customer: yup.string().required('Customer is required'),
  orderDate: yup.string().required('Order date is required'),
  items: yup.array().of(
    yup.object({
      productId: yup.string().required('Product is required'),
      skuId: yup.string().required('SKU is required'),
      quantity: yup.number().positive('Quantity must be positive').required('Quantity is required'),
      price: yup.number().positive('Price must be positive').required('Price is required'),
    })
  ).min(1, 'At least one item is required'),
});

const CreateFieldOrderPage = () => {
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [loadingData, setLoadingData] = useState(true);

  // Data from DMS
  const [retailers, setRetailers] = useState<Retailer[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [skusByProduct, setSkusByProduct] = useState<{ [productId: string]: SKU[] }>({});
  const [creditStatus, setCreditStatus] = useState<{ creditFlag: string; creditAvailable: number } | null>(null);
  const [duplicateWarning, setDuplicateWarning] = useState<string>('');

  // Load master data from DMS
  useEffect(() => {
    const loadMasterData = async () => {
      setLoadingData(true);
      try {
        const [retailersData, productsData] = await Promise.all([
          getRetailers(),
          getProducts(),
        ]);
        setRetailers(retailersData);
        setProducts(productsData);
      } catch (err) {
        setError('Failed to load master data from DMS');
      } finally {
        setLoadingData(false);
      }
    };
    loadMasterData();
  }, []);

  // Load SKUs when product is selected
  const loadSKUs = async (productId: string) => {
    if (!productId || skusByProduct[productId]) return;
    
    try {
      const skus = await getSKUsByProduct(productId);
      setSkusByProduct({ ...skusByProduct, [productId]: skus });
    } catch (err) {
      console.error('Error loading SKUs:', err);
    }
  };

  const formik = useFormik({
    initialValues: {
      customer: '',
      orderDate: new Date().toISOString().split('T')[0],
      remarks: '',
      items: [
        { id: '1', productId: '', skuId: '', quantity: '', price: '', total: 0 },
      ],
    },
    validationSchema,
    onSubmit: async (values) => {
      setError('');
      setSuccess(false);
      setSubmitting(true);

      try {
        // Check for duplicate orders
        for (const item of values.items) {
          if (item.skuId && item.quantity) {
            const isDuplicate = await checkDuplicateOrder(
              values.customer,
              item.skuId,
              parseFloat(item.quantity.toString()),
              values.orderDate
            );
            if (isDuplicate) {
              setDuplicateWarning(`Warning: Similar order exists for SKU ${item.skuId} on ${values.orderDate}`);
            }
          }
        }

        // Prepare order data
        const orderItems = values.items.map((item) => ({
          productId: item.productId,
          skuId: item.skuId,
          quantity: parseFloat(item.quantity.toString()),
          price: parseFloat(item.price.toString()),
          total: parseFloat(item.quantity.toString()) * parseFloat(item.price.toString()),
        }));

        const totalAmount = orderItems.reduce((sum, item) => sum + item.total, 0);

        const orderData: Omit<FieldOrder, 'id' | 'status' | 'createdAt' | 'dmsOrderId' | 'organizationId'> = {
          customerId: values.customer,
          orderDate: values.orderDate,
          items: orderItems,
          totalAmount,
          remarks: values.remarks,
        };

        // Create order in SFA
        const createdOrder = await createFieldOrder(orderData);

        // Submit to DMS
        const submitResult = await submitFieldOrderToDMS(createdOrder.id);

        if (submitResult.success) {
          setSuccess(true);
          setTimeout(() => {
            navigate('/sfa/field-orders/status');
          }, 2000);
        } else {
          setError(submitResult.message || 'Failed to submit order to DMS');
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to create order');
      } finally {
        setSubmitting(false);
      }
    },
  });

  // Load credit status when customer is selected
  useEffect(() => {
    const loadCreditStatus = async () => {
      if (!formik.values.customer) {
        setCreditStatus(null);
        return;
      }
      
      try {
        const status = await getCustomerCreditStatus(formik.values.customer);
        setCreditStatus({
          creditFlag: status.creditFlag,
          creditAvailable: status.creditAvailable,
        });
      } catch (err) {
        console.error('Error loading credit status:', err);
      }
    };
    loadCreditStatus();
  }, [formik.values.customer]);

  const handleAddItem = () => {
    formik.setFieldValue('items', [
      ...formik.values.items,
      { id: Date.now().toString(), productId: '', skuId: '', quantity: '', price: '', total: 0 },
    ]);
  };

  const handleRemoveItem = (id: string) => {
    formik.setFieldValue('items', formik.values.items.filter((item) => item.id !== id));
  };

  const handleProductChange = async (itemId: string, productId: string) => {
    const itemIndex = formik.values.items.findIndex((item) => item.id === itemId);
    formik.setFieldValue(`items.${itemIndex}.productId`, productId);
    formik.setFieldValue(`items.${itemIndex}.skuId`, '');
    formik.setFieldValue(`items.${itemIndex}.price`, '');
    
    if (productId) {
      await loadSKUs(productId);
    }
  };

  const handleSKUChange = async (itemId: string, skuId: string, customerId: string) => {
    const itemIndex = formik.values.items.findIndex((item) => item.id === itemId);
    formik.setFieldValue(`items.${itemIndex}.skuId`, skuId);
    
    if (skuId && customerId) {
      // Auto-fetch price from DMS
      const price = await getSKUPrice(skuId, customerId);
      if (price) {
        formik.setFieldValue(`items.${itemIndex}.price`, price);
      }
    }
  };

  const handleQuantityChange = (itemId: string, quantity: string) => {
    const itemIndex = formik.values.items.findIndex((item) => item.id === itemId);
    formik.setFieldValue(`items.${itemIndex}.quantity`, quantity);
    
    // Calculate total
    const item = formik.values.items[itemIndex];
    if (item.price && quantity) {
      const total = parseFloat(quantity) * parseFloat(item.price.toString());
      formik.setFieldValue(`items.${itemIndex}.total`, total);
    }
  };

  const handlePriceChange = (itemId: string, price: string) => {
    const itemIndex = formik.values.items.findIndex((item) => item.id === itemId);
    formik.setFieldValue(`items.${itemIndex}.price`, price);
    
    // Calculate total
    const item = formik.values.items[itemIndex];
    if (item.quantity && price) {
      const total = parseFloat(item.quantity.toString()) * parseFloat(price);
      formik.setFieldValue(`items.${itemIndex}.total`, total);
    }
  };

  if (loadingData) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '400px' }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box>
      <Box sx={{ mb: 2, pt: 1 }}>
        <Typography variant="h5" component="h1" sx={{ fontWeight: 700, mb: 0.25, letterSpacing: '-0.01em', fontSize: '1.25rem' }}>
          Create Field Order
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.875rem' }}>
          Create and submit field orders to DMS
        </Typography>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 1.5, borderRadius: 2 }} onClose={() => setError('')}>
          {error}
        </Alert>
      )}

      {success && (
        <Alert severity="success" sx={{ mb: 1.5, borderRadius: 2 }}>
          Order created and submitted to DMS successfully! Redirecting...
        </Alert>
      )}

      {duplicateWarning && (
        <Alert severity="warning" sx={{ mb: 1.5, borderRadius: 2 }} onClose={() => setDuplicateWarning('')}>
          {duplicateWarning}
        </Alert>
      )}

      {creditStatus && (
        <Alert 
          severity={creditStatus.creditFlag === 'blocked' ? 'error' : creditStatus.creditFlag === 'warning' ? 'warning' : 'info'}
          sx={{ mb: 1.5, borderRadius: 2 }}
        >
          Credit Status: {creditStatus.creditFlag.toUpperCase()} | 
          Available Credit: ₹{creditStatus.creditAvailable.toLocaleString()}
        </Alert>
      )}

      <Card
        elevation={0}
        sx={{
          border: '1px solid',
          borderColor: 'divider',
          borderRadius: 1,
          backgroundColor: '#ffffff',
          boxShadow: '0 0.25rem 0.375rem -0.0625rem rgba(0, 0, 0, 0.1), 0 0.125rem 0.25rem -0.0625rem rgba(0, 0, 0, 0.06)',
        }}
      >
        <CardContent sx={{ p: 2.5 }}>
          <form onSubmit={formik.handleSubmit}>
            <Grid container spacing={2} sx={{ mb: 3 }}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  select
                  label="Customer"
                  name="customer"
                  value={formik.values.customer}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.customer && Boolean(formik.errors.customer)}
                  helperText={formik.touched.customer && formik.errors.customer}
                  size="small"
                  required
                >
                  <MenuItem value="">Select Customer</MenuItem>
                  {retailers.map((retailer) => (
                    <MenuItem key={retailer.id} value={retailer.id}>
                      {retailer.retailerName} ({retailer.retailerCode})
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  type="date"
                  label="Order Date"
                  name="orderDate"
                  value={formik.values.orderDate}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.orderDate && Boolean(formik.errors.orderDate)}
                  helperText={formik.touched.orderDate && formik.errors.orderDate}
                  InputLabelProps={{ shrink: true }}
                  size="small"
                  required
                />
              </Grid>
            </Grid>

            <Box sx={{ mb: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="h6" sx={{ fontWeight: 600, color: '#344767' }}>
                Order Items
              </Typography>
              <Button
                variant="outlined"
                startIcon={<Add />}
                onClick={handleAddItem}
                size="small"
                sx={{ textTransform: 'none' }}
              >
                Add Item
              </Button>
            </Box>

            <TableContainer component={Paper} variant="outlined" sx={{ mb: 3 }}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Product</TableCell>
                    <TableCell>SKU</TableCell>
                    <TableCell>Quantity</TableCell>
                    <TableCell>Price (₹)</TableCell>
                    <TableCell>Total (₹)</TableCell>
                    <TableCell>Action</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {formik.values.items.map((item, index) => (
                    <TableRow key={item.id}>
                      <TableCell>
                        <TextField
                          select
                          size="small"
                          sx={{ minWidth: 150 }}
                          value={item.productId}
                          onChange={(e) => handleProductChange(item.id, e.target.value)}
                          error={formik.touched.items?.[index]?.productId && Boolean(
                            formik.errors.items?.[index] && typeof formik.errors.items[index] === 'object' 
                              ? (formik.errors.items[index] as any)?.productId 
                              : false
                          )}
                        >
                          <MenuItem value="">Select Product</MenuItem>
                          {products.map((product) => (
                            <MenuItem key={product.id} value={product.id}>
                              {product.name}
                            </MenuItem>
                          ))}
                        </TextField>
                      </TableCell>
                      <TableCell>
                        <TextField
                          select
                          size="small"
                          sx={{ minWidth: 120 }}
                          value={item.skuId}
                          onChange={(e) => handleSKUChange(item.id, e.target.value, formik.values.customer)}
                          error={formik.touched.items?.[index]?.skuId && Boolean(
                            formik.errors.items?.[index] && typeof formik.errors.items[index] === 'object' 
                              ? (formik.errors.items[index] as any)?.skuId 
                              : false
                          )}
                          disabled={!item.productId}
                        >
                          <MenuItem value="">Select SKU</MenuItem>
                          {skusByProduct[item.productId]?.map((sku) => (
                            <MenuItem key={sku.id} value={sku.id}>
                              {sku.code} - {sku.name}
                            </MenuItem>
                          ))}
                        </TextField>
                      </TableCell>
                      <TableCell>
                        <TextField
                          type="number"
                          size="small"
                          sx={{ width: 100 }}
                          value={item.quantity}
                          onChange={(e) => handleQuantityChange(item.id, e.target.value)}
                          error={formik.touched.items?.[index]?.quantity && Boolean(
                            formik.errors.items?.[index] && typeof formik.errors.items[index] === 'object' 
                              ? (formik.errors.items[index] as any)?.quantity 
                              : false
                          )}
                          inputProps={{ min: 1 }}
                        />
                      </TableCell>
                      <TableCell>
                        <TextField
                          type="number"
                          size="small"
                          sx={{ width: 100 }}
                          value={item.price}
                          onChange={(e) => handlePriceChange(item.id, e.target.value)}
                          error={formik.touched.items?.[index]?.price && Boolean(
                            formik.errors.items?.[index] && typeof formik.errors.items[index] === 'object' 
                              ? (formik.errors.items[index] as any)?.price 
                              : false
                          )}
                          inputProps={{ min: 0, step: 0.01 }}
                        />
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" sx={{ fontWeight: 500 }}>
                          ₹{item.total.toFixed(2)}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        {formik.values.items.length > 1 && (
                          <IconButton
                            size="small"
                            onClick={() => handleRemoveItem(item.id)}
                            color="error"
                          >
                            <Delete fontSize="small" />
                          </IconButton>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>

            <Box sx={{ mb: 2, display: 'flex', justifyContent: 'flex-end' }}>
              <Typography variant="h6" sx={{ fontWeight: 600, color: '#344767' }}>
                Total Amount: ₹{formik.values.items.reduce((sum, item) => sum + item.total, 0).toFixed(2)}
              </Typography>
            </Box>

            <Grid container spacing={2} sx={{ mt: 2 }}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  multiline
                  rows={3}
                  label="Remarks"
                  name="remarks"
                  value={formik.values.remarks}
                  onChange={formik.handleChange}
                  size="small"
                />
              </Grid>
            </Grid>

            <Box sx={{ mt: 3, display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
              <Button
                variant="outlined"
                startIcon={<Save />}
                onClick={() => {
                  // TODO: Save as draft
                  console.log('Save as draft');
                }}
                disabled={submitting}
                sx={{ textTransform: 'none' }}
              >
                Save as Draft
              </Button>
              <Button
                type="submit"
                variant="contained"
                startIcon={<Send />}
                disabled={submitting}
                sx={{
                  bgcolor: '#5e72e4',
                  '&:hover': { bgcolor: '#4c63d2' },
                  textTransform: 'none',
                }}
              >
                {submitting ? 'Submitting...' : 'Submit Order'}
              </Button>
            </Box>
          </form>
        </CardContent>
      </Card>
    </Box>
  );
};

export default CreateFieldOrderPage;
