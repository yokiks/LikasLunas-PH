# Admin Panel & Mobile App Integration Guide

## Overview
The LikasLunas Admin Panel is a standalone web application that manages herbal remedy data. Changes made in the admin panel can be synced to the mobile app through multiple methods.

## Architecture

```
┌─────────────────────────────────────────────┐
│          LikasLunas Mobile App              │
│     (React Native / Expo)                   │
│  - User-facing herbal knowledge base        │
│  - Real-time symptom matching               │
│  - Educational content delivery             │
└─────────────────────────────────────────────┘
              ↑                    ↓
         (Data Import)        (Data Display)
              │                    │
┌─────────────────────────────────────────────┐
│       Shared Data Format (JSON)             │
│  - herbalData.ts in mobile app              │
│  - localStorage in admin panel              │
└─────────────────────────────────────────────┘
              ↑
        (Managed By)
              │
┌─────────────────────────────────────────────┐
│     LikasLunas Admin Panel                  │
│          (React Web App)                    │
│  - Herb CRUD operations                     │
│  - Image management                         │
│  - Data backup & restore                    │
│  - Category & symptom management            │
└─────────────────────────────────────────────┘
```

## Data Flow

### 1. **Admin Panel to Mobile App (Recommended Methods)**

#### Method A: Export/Import (Manual)
```
Admin Panel Dashboard
    ↓
Click "Export Data" button
    ↓
Downloads JSON backup file
    ↓
Place in project directory
    ↓
Import into mobile app
    ↓
Mobile app updates herbalData.ts
```

**Steps:**
1. In admin panel, go to Dashboard
2. Click "Export Data" - this downloads a JSON file
3. This file can be:
   - Backed up for safety
   - Imported back later using "Import Data"
   - Parsed and converted to mobile app format

#### Method B: Direct Code Generation (Automated)
```
Admin Panel
    ↓
Generate TypeScript code
    ↓
Copy generated code
    ↓
Paste into /app/data/herbalData.ts
    ↓
Run: npm run web (web) or expo start (mobile)
    ↓
Mobile app refreshes automatically
```

#### Method C: Real-time Sync (Future - Backend Integration)
```
Admin Panel ←→ Backend Database ←→ Mobile App
    (RESTful API)
```

### 2. **Data Synchronization Steps**

#### For Development:
1. **Make changes in admin panel**
   ```
   Admin Panel → Herb Management → Add/Edit/Delete
   ```

2. **Export data**
   ```
   Dashboard → Export Data → Save JSON file
   ```

3. **Update mobile app**
   ```bash
   # Option: Copy generated TypeScript code
   # Replace /app/data/herbalData.ts content
   ```

4. **Test in mobile app**
   ```bash
   cd ..  # Go to project root
   npm run web  # For web testing
   # or
   expo start  # For mobile testing
   ```

#### For Production:
1. **Schedule regular backups**
   ```
   Admin Panel → Dashboard → Export Data (Weekly/Monthly)
   ```

2. **Version control**
   - Keep backups in Git
   - Tag versions with release numbers
   - Document changes in CHANGELOG

3. **Testing before deployment**
   - Test all herbs in development environment
   - Verify image loading
   - Check symptom recommendations
   - Validate all precautions and warnings

## Data Compatibility

### Required Fields (All Must Be Present)
- `id` - Unique identifier
- `name` - Common name
- `scientificName` - Scientific name
- `category` - Herb category
- `preparationMethod` - How to prepare
- `dosageGuide` - How to use
- `warning` - Important warnings
- `symptomScores` - Object with symptom effectiveness scores

### Optional Fields
- `imageBase64` - Base64 encoded image
- `imageName` - Image filename
- `createdAt` - Creation timestamp
- `updatedAt` - Last modification timestamp

### Data Validation Rules
- **Symptom Scores**: Must be 1-5 (higher = more effective)
- **Herb Name**: Must not be empty
- **Category**: Must match existing categories or create new one
- **Preparation**: Detailed steps required
- **Warnings**: Essential safety information

## File Locations

### Admin Panel
- **Data Storage**: Browser localStorage (key: `likaslunas_admin_data`)
- **Images**: Stored as Base64 in localStorage
- **Exports**: Downloaded to Downloads folder

### Mobile App
- **Data File**: `/app/data/herbalData.ts`
- **Components**: `/app/components/`
- **Images**: `/app/images/` (for old structure)
- **Alternative**: `/src/images/` (for web build)

## Environment Setup

### Admin Panel
```bash
cd admin
npm install
npm run dev          # Start development server
npm run build        # Create production build
```

### Mobile App (After Data Sync)
```bash
cd ..  # Project root
npm install
npm run web          # Web version
# or
expo start           # Mobile version
```

## Common Issues & Solutions

### Issue: Images Not Displaying
**Cause**: Base64 data corrupted or not properly encoded
**Solution**:
1. Re-upload image in admin panel
2. Ensure image size < 500KB
3. Use compressed images (JPG/PNG format)

### Issue: Data Not Updating in Mobile App
**Cause**: herbalData.ts not updated properly
**Solution**:
1. Verify file was overwritten completely
2. Check for syntax errors in file
3. Restart mobile app development server
4. Clear React Native cache: `watchman watch-del-all`

### Issue: Wrong Symptom Recommendations
**Cause**: Incorrect symptom scores in admin panel
**Solution**:
1. Review symptom scores (1-5 scale)
2. Higher = more effective for that symptom
3. Test with various symptom combinations
4. Verify scoreMatrix calculation in symptomEngine.ts

### Issue: localStorage Full
**Cause**: Too many large images stored
**Solution**:
1. Clear browser cache and localStorage
2. Compress images before upload
3. Remove unused herbs
4. Consider backend migration

## Best Practices

### For Admin Users
1. **Regular Backups**
   - Export data weekly
   - Store backups in safe location
   - Version backups with dates

2. **Data Quality**
   - Verify all required fields before saving
   - Use high-quality herb images
   - Provide accurate symptom scores
   - Include comprehensive warnings

3. **Testing**
   - Test each herb thoroughly
   - Verify symptom matching
   - Check precautions display
   - Validate images load correctly

### For Developers
1. **Version Control**
   - Track herbalData.ts changes
   - Use meaningful commit messages
   - Tag releases appropriately

2. **Testing**
   - Unit tests for new symptoms
   - Integration tests for data import
   - Visual regression testing

3. **Documentation**
   - Update CHANGELOG with new herbs
   - Document any data structure changes
   - Keep API documentation current

## Future Enhancements

### Short Term
- [ ] Batch import feature
- [ ] Data validation dashboard
- [ ] Change history/version tracking
- [ ] Duplicate detection

### Medium Term
- [ ] Backend API integration
- [ ] Real-time sync
- [ ] Role-based access control
- [ ] Advanced analytics

### Long Term
- [ ] Multi-language support
- [ ] AI-powered recommendations
- [ ] Herbal interaction checker
- [ ] Community contributions

## Database Migration (Future)

When ready to migrate from localStorage to a real database:

1. **Preparation**
   - Choose database (Firebase, PostgreSQL, MongoDB)
   - Design schema
   - Create API endpoints

2. **Migration**
   - Export current data
   - Transform to database format
   - Seed database
   - Test thoroughly

3. **Integration**
   - Update admin panel to use API
   - Update mobile app to fetch from API
   - Implement error handling
   - Add offline fallback

4. **Deployment**
   - Run data validation
   - Monitor performance
   - Keep backups
   - Be ready to rollback

## API Design (Future Reference)

```typescript
// Admin Panel API Endpoints
GET    /api/v1/admin/login
POST   /api/v1/admin/logout
GET    /api/v1/herbs
GET    /api/v1/herbs/:id
POST   /api/v1/herbs
PUT    /api/v1/herbs/:id
DELETE /api/v1/herbs/:id
POST   /api/v1/herbs/:id/image
GET    /api/v1/categories
POST   /api/v1/export
POST   /api/v1/import
GET    /api/v1/stats

// Mobile App API Endpoints (Read-only)
GET    /api/v1/herbs
GET    /api/v1/herbs/:id
GET    /api/v1/categories
GET    /api/v1/symptoms
POST   /api/v1/symptoms/search
```

## Support & Troubleshooting

For issues with:
- **Admin Panel**: Check `/admin/README.md`
- **Mobile App**: Check main project documentation
- **Data Sync**: Follow steps in this guide
- **General Help**: Contact development team

## Security Reminders

⚠️ **Important Security Considerations**:
1. Don't share admin credentials
2. Regularly export backups
3. Keep data in secure location
4. For production, use HTTPS
5. Implement proper authentication
6. Monitor unauthorized access attempts
7. Regular security audits

## Quick Reference Commands

```bash
# Admin Panel Development
cd admin && npm run dev

# Admin Panel Production Build
cd admin && npm run build

# Mobile App Development (Web)
npm run web

# Mobile App Development (Native)
expo start

# Export Admin Data
# In admin panel UI: Dashboard → Export Data

# Import Admin Data
# In admin panel UI: Dashboard → Import Data

# Clear Browser Data
# Browser DevTools → Storage → Clear All
```

## Version History

- **v1.0.0** - Initial release
  - Basic CRUD operations
  - Image upload support
  - Export/Import functionality
  - Responsive design
  - Secure authentication

## Contact & Support

For questions or issues regarding admin panel integration:
- Development Team
- Email: [support email]
- Issue Tracker: [GitHub/GitLab]
