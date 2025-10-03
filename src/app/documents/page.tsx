'use client';

import { useEffect, useState } from 'react';

export default function DocumentsPage() {
  const [documents, setDocuments] = useState<any[]>([]);

  useEffect(() => {
    fetchDocuments();
  }, []);

  const fetchDocuments = async () => {
    const res = await fetch('/api/documents');
    const data = await res.json();
    setDocuments(data);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Documents</h1>
        <button className="btn-primary">Upload Document</button>
      </div>

      {documents.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          No documents uploaded yet. Upload your resume, cover letters, and other documents.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {documents.map((doc) => (
            <div key={doc.id} className="card">
              <h3 className="font-semibold">{doc.name}</h3>
              <p className="text-sm text-gray-600">Version: {doc.version}</p>
              <p className="text-sm text-gray-600">Type: {doc.type}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
