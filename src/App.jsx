import React, { useState } from 'react';
import './App.css';

function App() {
  const [apiUrl, setApiUrl] = useState('http://localhost:8000');
  const [apiUrlInput, setApiUrlInput] = useState('');
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState(null);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('upload');

  const handleApiUrlSubmit = (e) => {
    e.preventDefault();
    if (apiUrlInput.trim()) {
      setApiUrl(apiUrlInput.trim());
      setApiUrlInput('');
      setError(null);
    }
  };

  const handleFileSelect = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile && selectedFile.type === 'application/pdf') {
      setFile(selectedFile);
      setError(null);
    } else {
      setError('Please select a valid PDF file');
    }
  };

  const handleCheck = async () => {
    if (!file) {
      setError('Please select a PDF file');
      return;
    }

    setLoading(true);
    setError(null);
    setReport(null);

    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch(`${apiUrl}/api/check`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }

      const data = await response.json();
      setReport({
        type: 'check',
        data: data,
      });
      setActiveTab('results');
    } catch (err) {
      setError(`Failed to check PDF: ${err.message}. Make sure the API URL is correct.`);
    } finally {
      setLoading(false);
    }
  };

  const handleFix = async () => {
    if (!file) {
      setError('Please select a PDF file');
      return;
    }

    setLoading(true);
    setError(null);
    setReport(null);

    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch(`${apiUrl}/api/fix`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${file.name.replace('.pdf', '')}_accessible.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);

      setReport({
        type: 'fix',
        message: 'PDF fixed and downloaded successfully!',
      });
      setActiveTab('results');
    } catch (err) {
      setError(`Failed to fix PDF: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <header className="header">
        <div className="container">
          <h1>AccessPDF Web</h1>
          <p>Make PDFs accessible with automated fixes and AI-powered alt text</p>
        </div>
      </header>

      <div className="container">
        <div className="settings-panel">
          <h3>⚙️ Server Configuration</h3>
          <form onSubmit={handleApiUrlSubmit}>
            <div className="input-group">
              <input
                type="text"
                placeholder="Enter API URL (e.g., https://your-railway-url.railway.app)"
                value={apiUrlInput}
                onChange={(e) => setApiUrlInput(e.target.value)}
              />
              <button type="submit">Update</button>
            </div>
          </form>
          <p className="current-url">Current: <code>{apiUrl}</code></p>
          <p className="hint">💡 Default: http://localhost:8000 (local development)</p>
        </div>

        <div className="tabs">
          <button
            className={`tab-button ${activeTab === 'upload' ? 'active' : ''}`}
            onClick={() => setActiveTab('upload')}
          >
            📄 Upload PDF
          </button>
          <button
            className={`tab-button ${activeTab === 'results' ? 'active' : ''}`}
            onClick={() => setActiveTab('results')}
            disabled={!report}
          >
            📊 Results
          </button>
        </div>

        {activeTab === 'upload' && (
          <div className="upload-section">
            <div className="file-upload">
              <input
                type="file"
                accept=".pdf"
                onChange={handleFileSelect}
                id="pdf-input"
              />
              <label htmlFor="pdf-input" className="file-label">
                <span>📁</span>
                <span>Click to select PDF or drag & drop</span>
                {file && <span className="file-name">✓ {file.name}</span>}
              </label>
            </div>

            {error && <div className="error-message">{error}</div>}

            <div className="action-buttons">
              <button
                className="btn btn-primary"
                onClick={handleCheck}
                disabled={!file || loading}
              >
                {loading ? 'Analyzing...' : '🔍 Check Accessibility'}
              </button>
              <button
                className="btn btn-success"
                onClick={handleFix}
                disabled={!file || loading}
              >
                {loading ? 'Processing...' : '✨ Fix & Download'}
              </button>
            </div>

            <div className="info-box">
              <h3>What's the difference?</h3>
              <ul>
                <li><strong>Check:</strong> Analyze your PDF for accessibility issues without modifying it</li>
                <li><strong>Fix & Download:</strong> Auto-fix structure, tags, reading order, and more. Download the accessible version</li>
              </ul>
            </div>
          </div>
        )}

        {activeTab === 'results' && report && (
          <div className="results-section">
            {report.type === 'check' && (
              <>
                <h2>📊 Accessibility Report</h2>
                <div className="report-content">
                  <pre>{JSON.stringify(report.data, null, 2)}</pre>
                </div>
              </>
            )}
            {report.type === 'fix' && (
              <>
                <h2>✅ Success</h2>
                <div className="success-message">
                  <p>{report.message}</p>
                  <p>Your accessible PDF has been downloaded and is ready to use.</p>
                </div>
              </>
            )}
          </div>
        )}
      </div>

      <footer className="footer">
        <p>AccessPDF Web — Making PDFs accessible to everyone</p>
        <p>
          <a href="https://github.com/laurenaulet/accesspdf" target="_blank" rel="noopener noreferrer">GitHub</a> •
          <a href="https://github.com/laurenaulet/accesspdf/blob/master/README.md" target="_blank" rel="noopener noreferrer"> Docs</a> •
          License: Apache 2.0
        </p>
      </footer>
    </div>
  );
}

export default App;