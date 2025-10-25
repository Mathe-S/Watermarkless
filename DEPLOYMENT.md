# Deployment Guide

## Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Git (for version control)

## Local Development

1. **Install Dependencies**
```bash
npm install
```

2. **Run Development Server**
```bash
npm run dev
```

3. **Open Browser**
Navigate to [http://localhost:3000](http://localhost:3000)

## Production Build

1. **Build the Application**
```bash
npm run build
```

2. **Test Production Build Locally**
```bash
npm start
```

## Deployment Options

### Option 1: Vercel (Recommended)

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
vercel
```

3. Follow the prompts to link your project

**Advantages:**
- Zero configuration
- Automatic HTTPS
- Global CDN
- Serverless functions support
- Perfect for Next.js apps

### Option 2: Netlify

1. Install Netlify CLI:
```bash
npm install -g netlify-cli
```

2. Build and deploy:
```bash
npm run build
netlify deploy --prod
```

**Advantages:**
- Great for static sites
- Built-in forms handling
- Split testing
- Deploy previews

### Option 3: Static Export

For hosting on any static host (GitHub Pages, S3, etc.):

1. Update `next.config.ts`:
```typescript
const nextConfig = {
  output: 'export',
  // ... other config
};
```

2. Build:
```bash
npm run build
```

3. Deploy the `out/` directory to your static host

### Option 4: Docker

1. Create `Dockerfile`:
```dockerfile
FROM node:18-alpine AS base

FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app
COPY package*.json ./
RUN npm ci

FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

FROM base AS runner
WORKDIR /app
ENV NODE_ENV production
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs
COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
USER nextjs
EXPOSE 3000
ENV PORT 3000
CMD ["node", "server.js"]
```

2. Build and run:
```bash
docker build -t watermarkless .
docker run -p 3000:3000 watermarkless
```

## Environment Variables

Currently, the app doesn't require any environment variables. All processing happens client-side.

Future additions might include:
- `NEXT_PUBLIC_ANALYTICS_ID` - Analytics tracking ID
- `NEXT_PUBLIC_API_URL` - Optional backend API URL

## Performance Optimization

### For Production Builds

1. **Enable Compression**
   - Most hosting platforms handle this automatically
   - For custom servers, enable gzip/brotli compression

2. **CDN Configuration**
   - Cache static assets aggressively
   - Set proper cache headers for model files

3. **Service Worker**
   - The app includes a service worker for offline support
   - Ensure it's properly configured for your domain

## Post-Deployment Checklist

- [ ] Test all upload methods (drag-drop, file, paste, camera)
- [ ] Verify image processing works correctly
- [ ] Test on multiple browsers (Chrome, Firefox, Safari, Edge)
- [ ] Test on mobile devices
- [ ] Verify PWA installation works
- [ ] Check offline functionality
- [ ] Test settings panel and batch processing
- [ ] Verify analytics tracking (locally stored)
- [ ] Check error handling and recovery
- [ ] Test manual editing tools
- [ ] Verify download functionality

## Monitoring

### Client-Side Monitoring

The app includes built-in analytics that stores metrics locally:
- Processing success rate
- Average processing time
- Error tracking
- Model usage statistics

Access via the Stats button in the header.

### Browser Console

Monitor for errors in the browser console:
```javascript
window.addEventListener('error', (e) => {
  console.error('Global error:', e.error);
});
```

## Troubleshooting

### Build Fails

**Issue:** TypeScript errors during build
**Solution:** Run `npm run lint` to identify and fix type errors

**Issue:** Missing dependencies
**Solution:** Delete `node_modules` and `package-lock.json`, then run `npm install`

### Runtime Issues

**Issue:** Images not uploading
**Solution:** Check browser console for CORS or file size errors

**Issue:** Processing hangs
**Solution:** Clear browser cache and local storage

**Issue:** PWA not installing
**Solution:** Ensure you're using HTTPS (required for PWA)

### Performance Issues

**Issue:** Slow processing
**Solution:** 
- Use LiteRT model for faster processing
- Process smaller images
- Clear cache if running low on memory

## Security Considerations

1. **Client-Side Only**
   - All processing happens in the browser
   - No data is sent to servers
   - No authentication required

2. **Content Security Policy**
   - Consider adding CSP headers for additional security
   - Example in `next.config.ts`:
   ```typescript
   async headers() {
     return [
       {
         source: '/:path*',
         headers: [
           {
             key: 'Content-Security-Policy',
             value: "default-src 'self'; script-src 'self' 'unsafe-eval'"
           }
         ]
       }
     ];
   }
   ```

3. **HTTPS Only**
   - Always serve over HTTPS in production
   - Required for PWA features and camera access

## Scaling Considerations

Since the app is fully client-side:
- **No server scaling needed**
- **Bandwidth**: Main concern is model file downloads
- **CDN**: Use a CDN to distribute model files globally
- **Caching**: Aggressive caching reduces bandwidth costs

## Cost Estimation

**Vercel/Netlify (Hobby/Free Tier):**
- $0/month for up to 100GB bandwidth
- Perfect for personal projects

**Vercel/Netlify (Pro):**
- ~$20/month
- Suitable for higher traffic

**Self-Hosted (VPS):**
- $5-20/month depending on provider
- Full control over infrastructure

## Maintenance

### Regular Updates

1. **Dependencies**
```bash
npm outdated
npm update
```

2. **Security Patches**
```bash
npm audit
npm audit fix
```

3. **Next.js Updates**
```bash
npm install next@latest react@latest react-dom@latest
```

### Backup

- Code is in Git (ensure regular commits)
- User data is stored in browser's localStorage (no backup needed)
- Consider exporting analytics data periodically

---

## Quick Deploy Commands

**Vercel:**
```bash
vercel --prod
```

**Netlify:**
```bash
netlify deploy --prod
```

**GitHub Pages (after static export):**
```bash
npm run build
gh-pages -d out
```

For more details, visit the [Next.js Deployment Documentation](https://nextjs.org/docs/deployment).
