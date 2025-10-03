'use client';

import { useState } from 'react';
import Papa from 'papaparse';

export default function ImportExportPage() {
  const [importing, setImporting] = useState(false);

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setImporting(true);

    Papa.parse(file, {
      header: true,
      complete: async (results) => {
        try {
          // Import opportunities from CSV
          for (const row of results.data as any[]) {
            if (row.companyName && row.role) {
              // First, check if company exists or create it
              const companiesRes = await fetch('/api/companies');
              const companies = await companiesRes.json();
              let company = companies.find((c: any) => c.name === row.companyName);

              if (!company) {
                const createRes = await fetch('/api/companies', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({ name: row.companyName, website: row.website || '' }),
                });
                company = await createRes.json();
              }

              // Create opportunity
              await fetch('/api/opportunities', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  companyId: company.id,
                  role: row.role,
                  status: row.status || 'wishlist',
                  deadline: row.deadline || undefined,
                  notes: row.notes || '',
                }),
              });
            }
          }

          alert('Import successful!');
        } catch (error) {
          console.error('Import error:', error);
          alert('Import failed');
        } finally {
          setImporting(false);
        }
      },
    });
  };

  const handleExport = async () => {
    try {
      const [oppsRes, companiesRes] = await Promise.all([
        fetch('/api/opportunities'),
        fetch('/api/companies'),
      ]);

      const opportunities = await oppsRes.json();
      const companies = await companiesRes.json();

      const csvData = opportunities.map((opp: any) => {
        const company = companies.find((c: any) => c.id === opp.companyId);
        return {
          companyName: company?.name || '',
          website: company?.website || '',
          role: opp.role,
          status: opp.status,
          deadline: opp.deadline || '',
          notes: opp.notes || '',
        };
      });

      const csv = Papa.unparse(csvData);
      const blob = new Blob([csv], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `opportunities-${new Date().toISOString().split('T')[0]}.csv`;
      a.click();
    } catch (error) {
      console.error('Export error:', error);
      alert('Export failed');
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold">Import/Export Data</h1>

      <div className="card space-y-6">
        <div>
          <h2 className="text-xl font-semibold mb-4">Import from CSV</h2>
          <p className="text-gray-600 mb-4">
            Upload a CSV file with columns: companyName, website, role, status, deadline, notes
          </p>
          <input
            type="file"
            accept=".csv"
            onChange={handleImport}
            disabled={importing}
            className="input"
          />
          {importing && <p className="text-sm text-blue-600 mt-2">Importing...</p>}
        </div>

        <div className="border-t pt-6">
          <h2 className="text-xl font-semibold mb-4">Export to CSV</h2>
          <p className="text-gray-600 mb-4">
            Download all your opportunities as a CSV file
          </p>
          <button onClick={handleExport} className="btn-primary">
            Export Opportunities
          </button>
        </div>
      </div>

      <div className="card bg-blue-50 border-blue-200">
        <h3 className="font-semibold text-blue-900 mb-2">CSV Format Example</h3>
        <pre className="text-sm text-blue-800 bg-blue-100 p-3 rounded overflow-x-auto">
{`companyName,website,role,status,deadline,notes
Google,https://google.com,Software Engineer Intern,applied,2025-03-15,Applied via careers page
Meta,https://meta.com,Product Manager Intern,interviewing,2025-04-01,Phone screen scheduled`}
        </pre>
      </div>
    </div>
  );
}
