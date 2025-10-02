# QR Code Generator 🔲

A beautiful, customizable QR code generator built with React, TypeScript, and Tailwind CSS. Create QR codes for URLs, text, and contact information (vCard) with extensive styling options.

![QR Code Generator](https://img.shields.io/badge/React-19.2.0-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8.2-blue)
![Vite](https://img.shields.io/badge/Vite-6.2.0-646CFF)

## ✨ Features

### QR Code Types
- **URL QR Codes** - Generate QR codes for websites and links
- **Text QR Codes** - Encode any text or message
- **Contact QR Codes** - Create vCard format QR codes with contact information (name, phone, email, organization, website)

### Customization Options
- **Color Picker** - Choose any color for your QR code
- **Module Styles** - Square, Dots, or Rounded patterns
- **Eye Frame Styles** - Square, Extra Rounded, or Dot corner frames
- **Eye Ball Styles** - Square or Dot center patterns
- **Logo Upload** - Add your logo to the center of the QR code (supports PNG, JPG, SVG)

### Download Options
- **Multiple Formats** - Export as PNG, JPG, or SVG
- **Custom Sizes** - Set download resolution from 64px to 4096px (for raster formats)
- **Vector Support** - SVG format for infinite scalability

### User Experience
- **Real-time Preview** - See your QR code update as you customize
- **Loading States** - Visual feedback during generation
- **Error Handling** - Clear error messages for invalid inputs
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- **Clean UI** - Modern, intuitive interface with gradient accents

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v16 or higher recommended)
- **npm** or **yarn** package manager

### Installation

1. **Clone the repository** (or download the source code)
   ```bash
   git clone <your-repo-url>
   cd QR-code
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   - Navigate to `http://localhost:3000`
   - The app will automatically reload when you make changes

### Build for Production

```bash
npm run build
```

The optimized production build will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## 📖 Usage Guide

### Creating a URL QR Code
1. Click on the **URL** tab
2. Enter your website URL (e.g., `https://example.com`)
3. Click **Generate QR Code**
4. Customize colors and styles as desired
5. Click **Download** to save

### Creating a Text QR Code
1. Click on the **Text** tab
2. Enter any text you want to encode
3. Click **Generate QR Code**
4. Customize and download

### Creating a Contact QR Code
1. Click on the **Contact** tab
2. Fill in contact details (at least one of Name, Phone, or Email is required)
   - Full Name
   - Phone Number
   - Email Address
   - Organization
   - Website
3. Click **Generate QR Code**
4. The QR code will be created in vCard format
5. When scanned, it will allow users to save the contact directly to their device

### Customizing Your QR Code
- **Color**: Click the color picker to choose your brand color
- **Module Style**: Change the pattern of the QR code dots
- **Eye Styles**: Customize the three corner squares
- **Add Logo**: Upload a PNG, JPG, or SVG logo (recommended size: 200x200px or smaller)
- **Download Format**: Choose PNG for photos, SVG for printing
- **Download Size**: Set the resolution (higher = better quality but larger file size)

## 🛠️ Technology Stack

- **React 19.2.0** - UI library
- **TypeScript 5.8.2** - Type safety and better developer experience
- **Vite 6.2.0** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **QR Code Styling** - Advanced QR code generation with styling options

## 📁 Project Structure

```
QR-code/
├── components/
│   ├── ContactForm.tsx      # Contact information form
│   ├── QRCodeDisplay.tsx    # QR code rendering and download
│   ├── Tabs.tsx             # Tab navigation component
│   ├── TextForm.tsx         # Text input form
│   └── UrlForm.tsx          # URL input form
├── App.tsx                  # Main application component
├── index.tsx                # Application entry point
├── types.ts                 # TypeScript type definitions
├── constants.ts             # Application constants
├── index.html               # HTML template
├── vite.config.ts           # Vite configuration
├── tsconfig.json            # TypeScript configuration
├── package.json             # Project dependencies
└── README.md                # This file
```

## 🎨 Customization Tips

### Best Practices for QR Codes
- **Contrast**: Use dark colors on light backgrounds for best scanning
- **Logo Size**: Keep logos small (recommended margin: 20px)
- **Testing**: Always test your QR codes with multiple scanning apps
- **Error Correction**: Higher contrast = more reliable scanning

### Recommended Settings
- **For Print**: Use SVG format for scalability
- **For Web**: Use PNG at 1024px or higher
- **For Business Cards**: Square or Extra Rounded corners look professional
- **With Logo**: Use Rounded dots style for better logo integration

## 🐛 Troubleshooting

### QR Code Not Scanning
- Ensure sufficient contrast between QR code and background
- Try removing the logo or making it smaller
- Increase the download size for better resolution
- Test with multiple QR code scanner apps

### Logo Not Appearing
- Check that the image file is a valid PNG, JPG, or SVG
- Try a smaller logo file size
- Ensure the image has a transparent or white background

### Build Errors
- Delete `node_modules` and `package-lock.json`, then run `npm install` again
- Ensure you're using Node.js v16 or higher
- Clear Vite cache: `rm -rf node_modules/.vite`

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 💡 Future Enhancements

- [ ] WiFi QR codes
- [ ] Email QR codes
- [ ] SMS QR codes
- [ ] Event/Calendar QR codes
- [ ] Batch QR code generation
- [ ] QR code history/saved codes
- [ ] Custom background colors
- [ ] Gradient QR codes
- [ ] Export to PDF

## 👨‍💻 Author

Built with ❤️ using React & TypeScript

---

**Enjoy creating beautiful QR codes!** 🎉
