import { useState } from 'react';

const ImportPage = ({ onSuccess }) => {
  const [file, setFile] = useState(null);
  const [delimiter, setDelimiter] = useState(',');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleFileChange = (event) => {
    setFile(event.target.files?.[0] || null);
    setMessage('');
    setError('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage('');
    setError('');

    if (!file) {
      setError('Please select a CSV file to upload.');
      return;
    }

    setLoading(true);
    try {
      const csvText = await file.text();
      const response = await fetch(`${import.meta.env.VITE_API_URL || '/api'}/import`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ csv: csvText, delimiter }),
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result?.message || 'Import failed');
      }

      setMessage(`Imported ${result.data.imported} of ${result.data.total} products successfully.`);
      setFile(null);
      if (onSuccess) {
        onSuccess();
      }
    } catch (err) {
      setError(err.message || 'Failed to import CSV');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-md p-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">Bulk Upload Products</h2>
      <p className="mb-6 text-gray-600">
        Upload a CSV file with one product per row. The first row should contain headers such as
        title, description, price, category, location, featured, status, stock, and custom field names.
      </p>

      {message && (
        <div className="mb-4 rounded border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
          {message}
        </div>
      )}
      {error && (
        <div className="mb-4 rounded border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">CSV File</label>
          <input type="file" accept=".csv" onChange={handleFileChange} className="w-full" />
          {file && <p className="mt-2 text-sm text-gray-600">Selected file: {file.name}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Delimiter</label>
          <input
            type="text"
            value={delimiter}
            onChange={(e) => setDelimiter(e.target.value)}
            className="w-24 rounded-lg border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="rounded-lg bg-blue-600 px-6 py-3 text-white hover:bg-blue-700 disabled:bg-blue-300"
        >
          {loading ? 'Uploading...' : 'Upload CSV'}
        </button>
      </form>
    </div>
  );
};

export default ImportPage;
