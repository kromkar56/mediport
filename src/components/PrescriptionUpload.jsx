import { useRef, useState } from 'react';

export default function PrescriptionUpload() {
  const fileRef = useRef();
  const [loading, setLoading] = useState(false);
  const [text, setText] = useState('');
  const [ocrAvailable, setOcrAvailable] = useState(true);

  const onFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setLoading(true);
    try {
      // Try to dynamically import tesseract.js. If it's not installed, gracefully notify.
      const Tesseract = await import('tesseract.js').catch(() => null);
      if (!Tesseract) {
        setOcrAvailable(false);
        alert('OCR library not installed. Install `tesseract.js` to enable OCR.');
        return;
      }
      const { data: { text: raw } } = await Tesseract.recognize(file, 'eng', { logger: () => {} });
      setText(raw);
    } catch (err) {
      console.error(err);
      alert('OCR failed');
    } finally { setLoading(false); }
  };

  return (
    <div className="card mb-3">
      <div className="card-header">Prescription Upload</div>
      <div className="card-body">
        <input type="file" accept="image/*" ref={fileRef} onChange={onFile} className="form-control mb-2" />
        {loading ? <div>Running OCR...</div> : (
          text ? (
            <div>
              <h6 className="mt-2">Extracted Text (edit before submit)</h6>
              <textarea className="form-control" rows={6} value={text} onChange={(e)=>setText(e.target.value)} />
              <button className="btn btn-success mt-2">Add to Order</button>
            </div>
          ) : (
            <div className="text-muted">{ocrAvailable ? 'No prescription uploaded yet.' : 'OCR not available. Install tesseract.js and run `npm install`.'}</div>
          )
        )}
      </div>
    </div>
  );
}
