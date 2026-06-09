# AccessPDF Web

A modern React web application for uploading PDFs and making them accessible using the [AccessPDF](https://github.com/laurenaulet/accesspdf) API.

## Features

✨ **PDF Accessibility Analysis**
- Check PDFs for accessibility issues
- Get detailed reports on what needs to be fixed

✨ **Automatic PDF Fixes**
- Fix structure, tags, reading order, headings, tables, links, and bookmarks
- Download the accessible version instantly

✨ **Easy Configuration**
- Set custom API server URL
- Works with local development server or Railway deployment

## Quick Start

### Prerequisites
- Node.js 16+ installed
- AccessPDF backend running (local or on Railway)

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Open browser to http://localhost:3000
```

### Build for Production

```bash
# Build optimized version
npm run build

# Preview build
npm run preview
```

## Deployment

### GitHub Pages

1. Update `vite.config.js` with your repository name:
```js
export default defineConfig({
  base: '/accesspdf-web/', // Change to your repo name
  // ... rest of config
})
```

2. Build and deploy:
```bash
npm run build
# Commit and push dist/ folder to gh-pages branch
```

### Netlify / Vercel

1. Connect this repository to Netlify/Vercel
2. Set build command: `npm run build`
3. Set publish directory: `dist`
4. Deploy automatically on git push

## Configuration

### Setting API Server

The app ships with `http://localhost:8000` as default (for local development).

To change it:

1. **In the app**: Use the "Server Configuration" panel to update the URL
2. **Permanently**: Edit `App.jsx` and change the default in `useState('http://localhost:8000')`

### Example API URLs

**Local Development:**
```
http://localhost:8000
```

**Railway Deployment:**
```
https://accesspdf-abc123.railway.app
```

**Custom Domain:**
```
https://api.yourdomain.com
```

## How It Works

1. **Upload PDF**: Select a PDF file from your computer
2. **Choose Action**:
   - **Check**: Analyze accessibility without modifying
   - **Fix & Download**: Auto-fix issues and download the result
3. **View Results**: See detailed reports or download fixed PDF

## Connecting to AccessPDF Backend

### Local Setup

```bash
# Terminal 1: Start AccessPDF backend
pip install accesspdf
accesspdf serve

# Terminal 2: Start React app
npm run dev
```

Then use `http://localhost:8000` as API URL.

### Remote Setup (Railway)

1. Deploy `laurenaulet/accesspdf` to Railway
2. Copy the public URL from Railway dashboard
3. Paste into the "Server Configuration" panel in the app

## Environment Variables

Create a `.env` file for optional configuration:

```
VITE_API_URL=http://localhost:8000
```

Then use in code:
```javascript
const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:8000';
```

## Project Structure

```
accesspdf-web/
├── src/
│   ├── App.jsx           # Main component
│   ├── App.css           # Styling
│   ├── main.jsx          # React entry point
│   └── index.css         # Global styles
├── index.html            # HTML entry point
├── vite.config.js        # Vite configuration
├── package.json          # Dependencies
└── README.md             # This file
```

## Browser Support

- Chrome/Edge: Latest 2 versions
- Firefox: Latest 2 versions
- Safari: Latest 2 versions

## Troubleshooting

### "Failed to check PDF: Connection refused"
- Make sure AccessPDF server is running
- Check API URL in Server Configuration panel
- For remote servers, verify the URL is correct

### "CORS error"
- If using remote API, it must have CORS enabled
- Local `accesspdf serve` has CORS enabled by default

### "Invalid PDF file"
- Only `.pdf` files are accepted
- Make sure file is not corrupted

## Contributing

Found a bug? Have a feature idea? Open an issue or submit a PR!

## License

This project is created to work with [AccessPDF](https://github.com/laurenaulet/accesspdf), which is licensed under Apache 2.0.

---

**Need help?**
- [AccessPDF GitHub](https://github.com/laurenaulet/accesspdf)
- [Vite Documentation](https://vitejs.dev)
- [React Documentation](https://react.dev)