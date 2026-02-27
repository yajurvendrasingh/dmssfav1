# 🎨 Design System Documentation

## Overview

This project uses a standardized design system to ensure consistency across all components. All design values are centralized in `src/constants/design.ts`, and reusable components are available in `src/components/common/`.

## Design Constants

All design values are defined in `src/constants/design.ts`. To change padding, colors, or spacing globally, update this file.

### Key Constants:

- **Border Radius**: `small` (8px), `medium` (16px), `large` (24px)
- **Padding**: `card` (20px), `cardLarge` (24px), `cardXLarge` (32px)
- **Spacing**: `pageHeader` (16px), `section` (12px), `card` (12px)
- **Colors**: Primary, borders, backgrounds, text colors
- **Shadows**: Card shadows with hover states

## Standardized Components

### 1. StandardCard

Reusable card component with consistent styling.

```tsx
import StandardCard from '../../components/common/StandardCard';

// Basic usage
<StandardCard>
  Your content here
</StandardCard>

// With custom padding
<StandardCard padding="large">
  Content with larger padding
</StandardCard>

// With border variant
<StandardCard cardVariant="bordered">
  Bordered card
</StandardCard>
```

**Props:**
- `padding`: 'standard' | 'large' | 'xlarge' (default: 'standard')
- `cardVariant`: 'default' | 'bordered' | 'elevated' (default: 'default')
- All standard MUI Card props (except `variant` and `sx`)

### 2. PageHeader

Standardized page header with title and subtitle.

```tsx
import PageHeader from '../../components/common/PageHeader';

<PageHeader 
  title="Page Title" 
  subtitle="Page description"
/>

// With action button
<PageHeader 
  title="Customers"
  subtitle="Manage your customers"
  action={<Button>Add New</Button>}
/>
```

**Props:**
- `title`: string (required)
- `subtitle`: string (optional)
- `action`: ReactNode (optional) - Right side action element

### 3. StandardButton

Standardized button with consistent styling.

```tsx
import StandardButton from '../../components/common/StandardButton';

<StandardButton buttonVariant="primary">Save</StandardButton>
<StandardButton buttonVariant="secondary">Cancel</StandardButton>
<StandardButton buttonVariant="outline">Reset</StandardButton>
```

**Props:**
- `buttonVariant`: 'primary' | 'secondary' | 'outline' (default: 'primary')
- All standard MUI Button props (except `variant`)

### 4. StandardAlert

Standardized alert component.

```tsx
import StandardAlert from '../../components/common/StandardAlert';

<StandardAlert severity="success">Success message</StandardAlert>
<StandardAlert severity="error">Error message</StandardAlert>
```

**Props:**
- All standard MUI Alert props

### 5. StandardAccordion

Standardized accordion component.

```tsx
import StandardAccordion from '../../components/common/StandardAccordion';
import { Add } from '@mui/icons-material';

<StandardAccordion
  expanded={isExpanded}
  onChange={handleChange}
  title="Create"
  icon={<Add />}
>
  <StandardCard>
    Accordion content
  </StandardCard>
</StandardAccordion>
```

**Props:**
- `expanded`: boolean (required)
- `onChange`: function (required)
- `title`: string (required)
- `icon`: ReactNode (optional)
- `children`: ReactNode (required)

## Migration Guide

### Before (Inconsistent):
```tsx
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
    Content
  </CardContent>
</Card>
```

### After (Standardized):
```tsx
<StandardCard cardVariant="bordered">
  Content
</StandardCard>
```

### Before (Inconsistent Header):
```tsx
<Box sx={{ mb: 2, pt: 1 }}>
  <Typography variant="h5" component="h1" sx={{ fontWeight: 700, mb: 0.25, letterSpacing: '-0.01em', fontSize: '1.25rem' }}>
    Page Title
  </Typography>
  <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.875rem' }}>
    Page description
  </Typography>
</Box>
```

### After (Standardized):
```tsx
<PageHeader 
  title="Page Title" 
  subtitle="Page description"
/>
```

## Benefits

1. **Consistency**: All components use the same design values
2. **Maintainability**: Change once, update everywhere
3. **Type Safety**: TypeScript ensures correct usage
4. **Less Code**: Reusable components reduce duplication
5. **Easy Updates**: Modify `design.ts` to update entire app

## Best Practices

1. **Always use StandardCard** instead of raw Card components
2. **Use PageHeader** for all page headers
3. **Use StandardButton** for primary actions
4. **Import from design constants** when you need custom styling
5. **Avoid hardcoded values** - use constants from `design.ts`

## Example: Complete Page

```tsx
import { Box } from '@mui/material';
import PageHeader from '../../components/common/PageHeader';
import StandardCard from '../../components/common/StandardCard';
import StandardButton from '../../components/common/StandardButton';
import StandardAlert from '../../components/common/StandardAlert';

const MyPage = () => {
  return (
    <Box>
      <PageHeader 
        title="My Page"
        subtitle="Page description"
        action={<StandardButton>Add New</StandardButton>}
      />

      <StandardAlert severity="info">
        Information message
      </StandardAlert>

      <StandardCard>
        Page content here
      </StandardCard>
    </Box>
  );
};
```
