# Tailwind CSS Configuration & Usage Guide

## ✅ Installation Complete

Tailwind CSS has been successfully installed and configured in the Digital E-Commerce Frontend project.

## 📦 Installed Packages

```json
{
  "devDependencies": {
    "tailwindcss": "^3.x.x",
    "postcss": "^8.x.x",
    "autoprefixer": "^10.x.x"
  }
}
```

## ⚙️ Configuration Files

### 1. tailwind.config.js

```javascript
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          // Blue color palette (50-950)
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
```

### 2. postcss.config.js

```javascript
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
```

### 3. src/index.css

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

## 🎨 Custom Component Classes

Pre-defined utility classes for common UI elements:

### Buttons

```jsx
// Primary Button
<button className="btn-primary">Click Me</button>

// Secondary Button
<button className="btn-secondary">Secondary</button>

// Outline Button
<button className="btn-outline">Outline</button>
```

### Form Inputs

```jsx
<input className="input-field" type="text" placeholder="Enter text" />
```

### Cards

```jsx
<div className="card">
  <h3>Card Title</h3>
  <p>Card content</p>
</div>
```

### Text Gradient

```jsx
<h1 className="text-gradient">Gradient Text</h1>
```

## 📝 Usage Examples

### 1. Layout Container

```jsx
<div className="container mx-auto px-4 py-8">{/* Content */}</div>
```

### 2. Responsive Grid

```jsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  {/* Grid items */}
</div>
```

### 3. Flexbox Layout

```jsx
<div className="flex items-center justify-between">
  <div>Left content</div>
  <div>Right content</div>
</div>
```

### 4. Card with Hover Effect

```jsx
<div className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow duration-300">
  <h3 className="text-xl font-bold mb-2">Card Title</h3>
  <p className="text-gray-600">Card description</p>
</div>
```

### 5. Form Input with Label

```jsx
<div className="mb-4">
  <label className="block text-gray-700 text-sm font-bold mb-2">
    Email Address
  </label>
  <input type="email" className="input-field" placeholder="you@example.com" />
</div>
```

### 6. Alert/Notification

```jsx
{
  /* Success Alert */
}
<div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg">
  Success message
</div>;

{
  /* Error Alert */
}
<div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg">
  Error message
</div>;

{
  /* Warning Alert */
}
<div className="bg-yellow-50 border border-yellow-200 text-yellow-700 px-4 py-3 rounded-lg">
  Warning message
</div>;
```

### 7. Modal Overlay

```jsx
<div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
  <div className="bg-white rounded-lg p-8 max-w-md w-full">
    {/* Modal content */}
  </div>
</div>
```

### 8. Navigation Link (Active State)

```jsx
<Link
  to="/products"
  className="text-gray-600 hover:text-blue-600 transition-colors duration-200"
>
  Products
</Link>
```

### 9. Badge/Tag

```jsx
<span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
  New
</span>
```

### 10. Loading Spinner

```jsx
<div className="flex justify-center items-center">
  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
</div>
```

## 🎯 Color Palette

### Primary Colors (Blue)

```jsx
// Background
bg-blue-50   // Lightest
bg-blue-100
...
bg-blue-600  // Primary
...
bg-blue-950  // Darkest

// Text
text-blue-600

// Border
border-blue-600
```

### Common Colors

```jsx
// Background
bg - white;
bg - gray - 50;
bg - gray - 100;
bg - gray - 800;

// Text
text - gray - 600;
text - gray - 700;
text - gray - 900;

// Border
border - gray - 300;
```

## 📐 Spacing Scale

```jsx
// Padding/Margin
p - 0; // 0px
p - 1; // 0.25rem (4px)
p - 2; // 0.5rem (8px)
p - 3; // 0.75rem (12px)
p - 4; // 1rem (16px)
p - 6; // 1.5rem (24px)
p - 8; // 2rem (32px)
p - 12; // 3rem (48px)
```

## 📱 Responsive Breakpoints

```jsx
// Mobile First Approach
className = "text-sm md:text-base lg:text-lg";

// Breakpoints:
// sm: 640px
// md: 768px
// lg: 1024px
// xl: 1280px
// 2xl: 1536px
```

## 🎨 Design System Guidelines

### 1. Consistent Spacing

- Use multiples of 4 (4, 8, 12, 16, 24, 32, 48, 64)
- `p-4`, `p-6`, `p-8` for padding
- `mb-4`, `mb-6`, `mb-8` for margins

### 2. Typography

```jsx
// Headings
text-3xl font-bold      // H1
text-2xl font-bold      // H2
text-xl font-semibold   // H3
text-lg font-medium     // H4

// Body
text-base               // Normal text
text-sm                 // Small text
text-gray-600           // Secondary text
```

### 3. Shadows

```jsx
shadow - sm; // Subtle shadow
shadow - md; // Medium shadow (cards)
shadow - lg; // Large shadow (modals)
shadow - xl; // Extra large shadow
```

### 4. Rounded Corners

```jsx
rounded - sm; // 2px
rounded; // 4px
rounded - lg; // 8px
rounded - xl; // 12px
rounded - full; // Fully rounded
```

### 5. Transitions

```jsx
transition-all duration-200
transition-colors duration-300
transition-shadow duration-200
```

## 🔧 VS Code Extensions (Recommended)

1. **Tailwind CSS IntelliSense**
   - Auto-completion
   - Linting
   - Hover previews

2. **PostCSS Language Support**
   - Syntax highlighting for PostCSS

## 📚 Best Practices

1. **Use Utility-First Approach**

   ```jsx
   // Good
   <div className="flex items-center justify-between p-4 bg-white rounded-lg">

   // Avoid custom CSS when possible
   ```

2. **Extract Common Patterns**

   ```jsx
   // Define in index.css under @layer components
   .btn-primary {
     @apply bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700;
   }
   ```

3. **Mobile-First Design**

   ```jsx
   <div className="text-sm md:text-base lg:text-lg">
   ```

4. **Use Consistent Color Palette**
   - Primary: blue-600
   - Success: green-600
   - Warning: yellow-600
   - Error: red-600

5. **Group Related Classes**
   ```jsx
   // Layout first, then styling
   <div className="flex items-center justify-between p-4 bg-white rounded-lg shadow-md">
   ```

## 🎯 Common Patterns for This Project

### Product Card

```jsx
<div className="card group cursor-pointer">
  <img
    src={product.image}
    alt={product.name}
    className="w-full h-48 object-cover rounded-lg mb-4"
  />
  <h3 className="text-lg font-semibold mb-2 group-hover:text-blue-600 transition-colors">
    {product.name}
  </h3>
  <p className="text-gray-600 mb-4">{product.description}</p>
  <div className="flex items-center justify-between">
    <span className="text-2xl font-bold text-blue-600">${product.price}</span>
    <button className="btn-primary">Add to Cart</button>
  </div>
</div>
```

### Data Table Row

```jsx
<tr className="border-b hover:bg-gray-50 transition-colors">
  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{data}</td>
</tr>
```

### Form Section

```jsx
<div className="bg-white rounded-lg shadow-md p-6 mb-6">
  <h2 className="text-2xl font-bold mb-6">Form Title</h2>
  <form className="space-y-4">{/* Form fields */}</form>
</div>
```

## 🚀 Next Steps

1. Update existing components to use Tailwind classes
2. Remove old CSS files (if any)
3. Create reusable component library
4. Implement consistent design patterns
5. Add dark mode support (optional)

## 📖 Resources

- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Tailwind UI Components](https://tailwindui.com/)
- [Headless UI (Unstyled Components)](https://headlessui.com/)

---

**Status**: ✅ Tailwind CSS Configured and Ready
**Updated**: February 3, 2026
