import React, { useRef, useEffect, useState } from 'react';

// The QRCodeStyling class is available globally from the script in index.html
declare var QRCodeStyling: any;

type DownloadFormat = 'png' | 'jpeg' | 'svg';

interface QRCodeDisplayProps {
  data: string;
  color: string;
  logoSrc: string | null;
  dotsStyle: string;
  cornersSquareStyle: string;
  cornersDotStyle: string;
  downloadFormat: DownloadFormat;
  downloadSize: number;
}

const QRCodeDisplay: React.FC<QRCodeDisplayProps> = ({ 
  data, 
  color, 
  logoSrc,
  dotsStyle,
  cornersSquareStyle,
  cornersDotStyle,
  downloadFormat,
  downloadSize
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const qrCodeInstanceRef = useRef<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isDownloading, setIsDownloading] = useState<boolean>(false);

  // Initialize QR code instance
  useEffect(() => {
    if (ref.current) {
      qrCodeInstanceRef.current = new QRCodeStyling({
        width: 256,
        height: 256,
        type: 'svg',
        data: 'https://aistudio.google.com', // Initial dummy data
        image: '',
        dotsOptions: {
          color: '#4338ca',
          type: 'rounded'
        },
        backgroundOptions: {
          color: '#ffffff',
        },
        cornersSquareOptions: {
          type: 'extra-rounded',
        },
        cornersDotOptions: {
          type: 'dot'
        },
        imageOptions: {
          crossOrigin: 'anonymous',
          margin: 10
        }
      });
      qrCodeInstanceRef.current.append(ref.current);
    }
  }, []);

  // Update QR code when props change
  useEffect(() => {
    if (!qrCodeInstanceRef.current) return;

    if (!data) {
      if (ref.current && ref.current.firstChild) {
        (ref.current.firstChild as HTMLElement).style.display = 'none';
      }
      setError(null);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setError(null);

    // Defer update to allow UI to show loading state
    const timer = setTimeout(() => {
      try {
        if (ref.current && ref.current.firstChild) {
          (ref.current.firstChild as HTMLElement).style.display = 'block';
        }
        qrCodeInstanceRef.current.update({
          data: data,
          image: logoSrc || '',
          dotsOptions: {
            color: color,
            type: dotsStyle,
          },
          cornersSquareOptions: {
            color: color,
            type: cornersSquareStyle,
          },
          cornersDotOptions: {
            color: color,
            type: cornersDotStyle
          }
        });
      } catch (e) {
        console.error(e);
        setError("Failed to generate QR code. The input data may be too long.");
      } finally {
        setIsLoading(false);
      }
    }, 50); // Small delay to allow render cycle for loader

    return () => clearTimeout(timer); // Cleanup timer

  }, [data, color, logoSrc, dotsStyle, cornersSquareStyle, cornersDotStyle]);

  const handleDownload = async () => {
    if (!data || error || isLoading || isDownloading) return;

    setIsDownloading(true);
    try {
      // Create a new instance configured for download to not affect the displayed QR code
      const downloadQrCode = new QRCodeStyling({
        width: downloadSize,
        height: downloadSize,
        type: downloadFormat,
        data: data,
        image: logoSrc || undefined,
        dotsOptions: {
          color: color,
          type: dotsStyle,
        },
        backgroundOptions: {
          color: '#ffffff',
        },
        cornersSquareOptions: {
          color: color,
          type: cornersSquareStyle,
        },
        cornersDotOptions: {
          color: color,
          type: cornersDotStyle,
        },
        imageOptions: {
          crossOrigin: 'anonymous',
          margin: 20,
        },
      });

      await downloadQrCode.download({
        name: 'qrcode',
        extension: downloadFormat,
      });

    } catch (e) {
      console.error("Download failed", e);
      setError("An error occurred during the download.");
    } finally {
      setIsDownloading(false);
    }
  };
  
  const QrPlaceholderIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-24 w-24 text-indigo-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.5 3.5h17v17h-17z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 5h4v4H5zM15 5h4v4h-4zM5 15h4v4H5z" />
    </svg>
  );

  const LoadingSpinner = () => (
    <div className="absolute inset-0 flex items-center justify-center bg-white/70 backdrop-blur-sm rounded-lg" aria-label="Loading QR Code">
        <svg className="animate-spin h-10 w-10 text-indigo-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
    </div>
  );
  
  const ErrorDisplay = () => (
    <div className="w-64 h-64 bg-red-50 border border-red-200 text-red-700 rounded-lg flex flex-col items-center justify-center text-center p-4" role="alert">
      <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mb-2 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
      <p className="font-semibold">Generation Failed</p>
      <p className="text-sm mt-1">{error}</p>
    </div>
  );

  return (
    <div className="flex flex-col items-center justify-center space-y-4 w-full h-full">
      {error ? <ErrorDisplay /> : (
        <>
          <div className="relative w-[256px] h-[256px]">
            <div ref={ref} className="w-full h-full rounded-lg shadow-md bg-white overflow-hidden"></div>
            {isLoading && <LoadingSpinner />}
            {!data && !isLoading && (
               <div className="absolute inset-0 z-10 w-full h-full bg-white/50 rounded-lg flex flex-col items-center justify-center text-center text-indigo-400 p-4">
                  <QrPlaceholderIcon />
                  <p className="mt-2 font-medium text-indigo-900/60">Your QR code will appear here.</p>
              </div>
            )}
          </div>
          
          {data && (
            <button
              onClick={handleDownload}
              disabled={isLoading || isDownloading}
              className="w-full max-w-[256px] flex items-center justify-center px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-md hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-200 ease-in-out disabled:from-slate-400 disabled:to-slate-400 disabled:cursor-not-allowed shadow"
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Generating...
                </>
              ) : isDownloading ? (
                 <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Preparing...
                </>
              ) : (
                <>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  Download
                </>
              )}
            </button>
          )}
        </>
      )}
    </div>
  );
};

export default QRCodeDisplay;
