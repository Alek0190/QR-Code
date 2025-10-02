import React, { useState, useCallback, useRef } from 'react';
import { QrCodeType, ContactInfo } from './types';
import { TABS } from './constants';
import UrlForm from './components/UrlForm';
import TextForm from './components/TextForm';
import ContactForm from './components/ContactForm';
import Tabs from './components/Tabs';
import QRCodeDisplay from './components/QRCodeDisplay';

// Extend the Window interface to include QRCodeStyling
declare global {
  interface Window {
    QRCodeStyling: any;
  }
}

type DownloadFormat = 'png' | 'jpeg' | 'svg';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<QrCodeType>(QrCodeType.URL);
  const [qrCodeData, setQrCodeData] = useState<string>('');
  const [color, setColor] = useState<string>('#4338ca'); // Indigo color
  const [logoSrc, setLogoSrc] = useState<string | null>(null);
  const [dotsStyle, setDotsStyle] = useState('rounded');
  const [cornersSquareStyle, setCornersSquareStyle] = useState('extra-rounded');
  const [cornersDotStyle, setCornersDotStyle] = useState('dot');
  const [downloadFormat, setDownloadFormat] = useState<DownloadFormat>('png');
  const [downloadSize, setDownloadSize] = useState<number>(1024);


  const logoInputRef = useRef<HTMLInputElement>(null);

  const handleUrlGenerate = (url: string) => {
    setQrCodeData(url);
  };

  const handleTextGenerate = (text: string) => {
    setQrCodeData(text);
  };
  
  const vCardFormatter = (contact: ContactInfo): string => {
    let vCard = 'BEGIN:VCARD\n';
    vCard += 'VERSION:3.0\n';
    if (contact.name) vCard += `FN:${contact.name}\n`;
    if (contact.organization) vCard += `ORG:${contact.organization}\n`;
    if (contact.phone) vCard += `TEL;TYPE=WORK,VOICE:${contact.phone}\n`;
    if (contact.email) vCard += `EMAIL:${contact.email}\n`;
    if (contact.website) vCard += `URL:${contact.website}\n`;
    vCard += 'END:VCARD';
    return vCard;
  };

  const handleContactGenerate = useCallback((contact: ContactInfo) => {
    const vCardString = vCardFormatter(contact);
    setQrCodeData(vCardString);
  }, []);

  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const maxSize = 5 * 1024 * 1024; // 5MB limit
      
      // Validate file size
      if (file.size > maxSize) {
        alert('Logo file is too large. Please choose an image under 5MB.');
        if (logoInputRef.current) {
          logoInputRef.current.value = '';
        }
        return;
      }
      
      // Validate file type
      const validTypes = ['image/png', 'image/jpeg', 'image/jpg', 'image/svg+xml'];
      if (!validTypes.includes(file.type)) {
        alert('Invalid file type. Please upload a PNG, JPG, or SVG image.');
        if (logoInputRef.current) {
          logoInputRef.current.value = '';
        }
        return;
      }
      
      const reader = new FileReader();
      reader.onload = (event) => {
        setLogoSrc(event.target?.result as string);
      };
      reader.onerror = () => {
        alert('Error reading file. Please try again.');
        if (logoInputRef.current) {
          logoInputRef.current.value = '';
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const clearLogo = () => {
    setLogoSrc(null);
    if (logoInputRef.current) {
      logoInputRef.current.value = '';
    }
  };

  const renderActiveForm = () => {
    switch (activeTab) {
      case QrCodeType.URL:
        return <UrlForm onGenerate={handleUrlGenerate} />;
      case QrCodeType.TEXT:
        return <TextForm onGenerate={handleTextGenerate} />;
      case QrCodeType.CONTACT:
        return <ContactForm onGenerate={handleContactGenerate} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen font-sans text-slate-800 flex flex-col items-center p-4 sm:p-6 md:p-8">
      <header className="mb-8 text-center">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-800 tracking-tight bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
          QR Code Generator
        </h1>
        <p className="text-slate-500 mt-3 text-lg">Create and customize beautiful QR codes instantly.</p>
      </header>

      <main className="w-full max-w-5xl bg-white rounded-2xl shadow-lg p-6 md:p-8">
        <div className="flex flex-col md:flex-row gap-8">
          <div className="flex-1">
            <Tabs tabs={TABS} activeTab={activeTab} onTabChange={setActiveTab} />
            <div className="mt-6">
              {renderActiveForm()}
            </div>
            
            <div className="mt-8 pt-6 border-t border-gray-200">
              <h3 className="text-xl font-bold text-slate-800 mb-4">Customize Your QR Code</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                <div>
                  <label htmlFor="color" className="block text-sm font-medium text-slate-600">Color</label>
                  <input
                    type="color"
                    id="color"
                    value={color}
                    onChange={(e) => setColor(e.target.value)}
                    className="mt-1 h-10 w-full p-1 border border-gray-300 rounded-md cursor-pointer appearance-none focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500"
                  />
                </div>
                <div>
                  <label htmlFor="dotsStyle" className="block text-sm font-medium text-slate-600">Module Style</label>
                   <select id="dotsStyle" value={dotsStyle} onChange={(e) => setDotsStyle(e.target.value)} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-purple-500 focus:border-purple-500 sm:text-sm rounded-md border">
                    <option value="square">Square</option>
                    <option value="dots">Dots</option>
                    <option value="rounded">Rounded</option>
                  </select>
                </div>
                 <div>
                  <label htmlFor="cornersSquareStyle" className="block text-sm font-medium text-slate-600">Eye Frame Style</label>
                   <select id="cornersSquareStyle" value={cornersSquareStyle} onChange={(e) => setCornersSquareStyle(e.target.value)} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-purple-500 focus:border-purple-500 sm:text-sm rounded-md border">
                    <option value="square">Square</option>
                    <option value="extra-rounded">Extra Rounded</option>
                    <option value="dot">Dot</option>
                  </select>
                </div>
                 <div>
                  <label htmlFor="cornersDotStyle" className="block text-sm font-medium text-slate-600">Eye Ball Style</label>
                   <select id="cornersDotStyle" value={cornersDotStyle} onChange={(e) => setCornersDotStyle(e.target.value)} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-purple-500 focus:border-purple-500 sm:text-sm rounded-md border">
                    <option value="square">Square</option>
                     <option value="dot">Dot</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="logo" className="block text-sm font-medium text-slate-600">Add Logo (optional)</label>
                  <div className="mt-1 flex items-center space-x-2">
                    <input
                      ref={logoInputRef}
                      type="file"
                      id="logo"
                      accept="image/png, image/jpeg, image/svg+xml"
                      onChange={handleLogoChange}
                      className="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-purple-50 file:text-purple-700 hover:file:bg-purple-100 cursor-pointer"
                    />
                    {logoSrc && (
                      <button onClick={clearLogo} aria-label="Remove logo" className="p-1.5 text-slate-500 hover:text-slate-700 focus:outline-none focus:ring-2 focus:ring-purple-500 rounded-full">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-200">
                <h3 className="text-xl font-bold text-slate-800 mb-4">Download Options</h3>
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                    <div>
                        <label htmlFor="downloadFormat" className="block text-sm font-medium text-slate-600">Format</label>
                        <select 
                            id="downloadFormat" 
                            value={downloadFormat} 
                            onChange={(e) => setDownloadFormat(e.target.value as DownloadFormat)} 
                            className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-purple-500 focus:border-purple-500 sm:text-sm rounded-md border"
                        >
                            <option value="png">PNG</option>
                            <option value="jpeg">JPG</option>
                            <option value="svg">SVG</option>
                        </select>
                    </div>
                    <div>
                        <label htmlFor="downloadSize" className="block text-sm font-medium text-slate-600">Size (px)</label>
                        <input
                            type="number"
                            id="downloadSize"
                            value={downloadSize}
                            onChange={(e) => setDownloadSize(Number(e.target.value))}
                            min="64"
                            max="4096"
                            step="64"
                            className="mt-1 block w-full pl-3 pr-3 py-2 text-base border-gray-300 focus:outline-none focus:ring-purple-500 focus:border-purple-500 sm:text-sm rounded-md border disabled:bg-slate-100 disabled:text-slate-500"
                            disabled={downloadFormat === 'svg'}
                        />
                         {downloadFormat === 'svg' && <p className="text-xs text-slate-500 mt-1">Size is handled by vector properties.</p>}
                    </div>
                 </div>
            </div>

          </div>
          <div className="w-full md:w-80 lg:w-96 flex-shrink-0 bg-gradient-to-br from-indigo-50 to-purple-50 p-6 rounded-xl flex items-center justify-center">
            <QRCodeDisplay 
              data={qrCodeData} 
              color={color} 
              logoSrc={logoSrc}
              dotsStyle={dotsStyle}
              cornersSquareStyle={cornersSquareStyle}
              cornersDotStyle={cornersDotStyle}
              downloadFormat={downloadFormat}
              downloadSize={downloadSize}
            />
          </div>
        </div>
      </main>
      
      <footer className="mt-12 text-center text-slate-500">
        <p>&copy; {new Date().getFullYear()} QR Code Generator. Built with React & Tailwind CSS.</p>
      </footer>
    </div>
  );
};

export default App;