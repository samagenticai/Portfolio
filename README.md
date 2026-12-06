# Syed Ahmad Digital Solutions

Official web platform for **Syed Ahmad Digital Solutions** ([syedahmad.site](https://syedahmad.site)) featuring an interactive Three.js 3D studio, modern glassmorphic portfolio shelf, mobile 3D card deck & cover-flow, and an Express + MongoDB contact API.

## Production Deployment

### Option 1: Vercel (Frontend + Custom Domain)
1. Import `https://github.com/samagenticai/Portfolio.git` in Vercel (`vercel.json` is preconfigured).
2. Add your custom domain (`syedahmad.site` and `www.syedahmad.site`) in Vercel Domain Settings.
3. Optional environment variables in Vercel:
   - `VITE_API_URL` (if hosting the Express backend separately on Render/Railway)
   - `VITE_FORMSPREE_URL` (if using Formspree directly for contact submissions)

### Option 2: Full-Stack Single Deployment (Render / Railway / VPS)
1. **Build Command:** `npm install --prefix backend && npm run build`
2. **Start Command:** `npm start`
3. **Environment Variables:**
   - `NODE_ENV=production`
   - `MONGO_URI=<your MongoDB Atlas URI>`
   - `CLIENT_ORIGIN=https://syedahmad.site,https://www.syedahmad.site`

## Customization Before Launch
Update your business email, WhatsApp number, and social links in `frontend/src/data.js`.
