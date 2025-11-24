# Bilingual System Documentation (English/Arabic)

## Overview
The Zliten Medical Center Hospital Management System now supports full bilingual functionality with English and Arabic languages, including RTL (Right-to-Left) support for Arabic.

## Architecture

### 1. **Translation Files**
Location: `/locales/`
- `en.json` - English translations
- `ar.json` - Arabic translations (with RTL support)

### 2. **i18n Configuration**
File: `/config/i18n.js`
- Manages language configuration
- Handles locale switching
- Auto-reloads translations in development

### 3. **Middleware Integration**
Location: `app.js`
- Cookie-based language persistence
- Session-based language storage
- Query parameter language switching (`?lang=en` or `?lang=ar`)

## How to Use

### For Users
1. **Switch Language**: Click the language switcher button (EN/عربي) at the top-right of any page
2. **URL Parameter**: Add `?lang=en` or `?lang=ar` to any URL
3. **Persistent**: Your language choice is saved in cookies and persists across sessions

### For Developers

#### 1. Using Translations in EJS Templates
```ejs
<!-- Simple translation -->
<h1><%= __('dashboard.title') %></h1>

<!-- With variables -->
<p><%= __('messages.welcome', { name: 'John' }) %></p>

<!-- Accessing nested keys -->
<%= __('common.hospital_name') %>
<%= __('nav.dashboard') %>
<%= __('patient.add_title') %>
```

#### 2. RTL Support
```ejs
<!-- Check if RTL -->
<% if (isRTL) { %>
  <!-- Arabic-specific styles or layout -->
<% } %>

<!-- HTML direction attribute -->
<html lang="<%= currentLanguage %>" dir="<%= isRTL ? 'rtl' : 'ltr' %>">

<!-- Bootstrap RTL -->
<% if (isRTL) { %>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.rtl.min.css" rel="stylesheet">
<% } else { %>
  <link href="./css/bootstrap.min.css" rel="stylesheet">
<% } %>
```

#### 3. Adding New Translations
Update both `locales/en.json` and `locales/ar.json`:

```json
// en.json
{
  "section": {
    "new_key": "English Translation"
  }
}

// ar.json
{
  "section": {
    "new_key": "الترجمة العربية"
  }
}
```

#### 4. Translation Structure
```
common      - Common words (logout, add, edit, delete, etc.)
nav         - Navigation items
dashboard   - Dashboard specific
patient     - Patient module
staff       - Staff module
medical_staff - Medical staff in patient forms
login       - Login page
messages    - Success/error messages
form        - Form elements
```

## Implementation Checklist

### ✅ Completed:
- [x] i18n infrastructure setup
- [x] English and Arabic translation files
- [x] RTL support for Arabic
- [x] Language switcher component
- [x] Cookie-based persistence
- [x] Bootstrap RTL integration
- [x] Dashboard basic setup

### 🔄 To Be Implemented:
- [ ] Dashboard page full translation
- [ ] All Patients page translation
- [ ] Add Patient form translation
- [ ] Patient view/edit pages translation
- [ ] All Staff page translation
- [ ] Add Staff form translation
- [ ] Staff view/edit pages translation
- [ ] Login page translation
- [ ] Error pages translation

## Translation Keys Reference

### Common Section
```javascript
__('common.hospital_name')    // "Zliten Medical Center" / "مركز زليتن الطبي"
__('common.logout')           // "Logout" / "تسجيل الخروج"
__('common.add')              // "Add" / "إضافة"
__('common.edit')             // "Edit" / "تعديل"
```

### Navigation
```javascript
__('nav.dashboard')           // "Dashboard" / "لوحة التحكم"
__('nav.all_patients')        // "All Patients" / "جميع المرضى"
__('nav.add_patient')         // "Add Patient" / "إضافة مريض"
```

### Dashboard
```javascript
__('dashboard.title')         // "Hospital Dashboard" / "لوحة تحكم المستشفى"
__('dashboard.total_patients') // "Total Patients" / "إجمالي المرضى"
```

## RTL Styling Tips

### CSS for RTL Support
```css
/* Use logical properties */
margin-inline-start: 10px;  /* Instead of margin-left */
padding-inline-end: 20px;   /* Instead of padding-right */

/* Conditional styling */
[dir="rtl"] .element {
  text-align: right;
}

[dir="ltr"] .element {
  text-align: left;
}
```

### Bootstrap RTL Classes
Bootstrap 5 provides automatic RTL support:
- `ms-*` becomes `me-*` in RTL (margin-start)
- `float-start` becomes `float-end` in RTL
- Flexbox automatically reverses

## Testing

### Test Language Switching:
1. Visit any page
2. Click EN/عربي buttons
3. Verify:
   - Text direction changes (LTR/RTL)
   - All text is translated
   - Layout adjusts properly
   - Language persists on page refresh

### Test URL Parameters:
```
http://localhost:3000/H?lang=en
http://localhost:3000/H?lang=ar
http://localhost:3000/staff/all?lang=ar
```

## Best Practices

1. **Always use translation keys** - Never hardcode text
2. **Keep keys organized** - Use nested structure
3. **Sync both files** - Always update en.json and ar.json together
4. **Test in both languages** - Ensure UI works in both directions
5. **Use logical CSS properties** - For automatic RTL support
6. **Keep translations concise** - Arabic text may be longer than English

## NPM Packages Used
```json
{
  "i18n": "^0.15.1",
  "cookie-parser": "^1.4.6"
}
```

## Support
For issues or questions about the bilingual system:
- Check translation files in `/locales/`
- Review i18n config in `/config/i18n.js`
- Test language switching with URL parameters

---
**Version**: 1.0.0  
**Last Updated**: November 21, 2025  
**Languages**: English (en), Arabic (ar)
