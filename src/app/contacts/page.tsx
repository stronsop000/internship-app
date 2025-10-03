'use client';

import { useEffect, useState } from 'react';
import { Contact, Company } from '@/types';

export default function ContactsPage() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [companies, setCompanies] = useState<Company[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    companyId: '',
    role: '',
    type: 'other' as const,
    notes: '',
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const [contactsRes, companiesRes] = await Promise.all([
      fetch('/api/contacts'),
      fetch('/api/companies'),
    ]);
    setContacts(await contactsRes.json());
    setCompanies(await companiesRes.json());
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch('/api/contacts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });
    setFormData({ name: '', email: '', phone: '', companyId: '', role: '', type: 'other', notes: '' });
    setShowForm(false);
    fetchData();
  };

  const getCompanyName = (id?: string) => companies.find(c => c.id === id)?.name || 'N/A';

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Contacts</h1>
        <button onClick={() => setShowForm(!showForm)} className="btn-primary">
          {showForm ? 'Cancel' : 'Add Contact'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="card space-y-4">
          <input
            type="text"
            placeholder="Name *"
            className="input"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />
          <input
            type="email"
            placeholder="Email"
            className="input"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />
          <input
            type="tel"
            placeholder="Phone"
            className="input"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          />
          <select
            className="input"
            value={formData.companyId}
            onChange={(e) => setFormData({ ...formData, companyId: e.target.value })}
          >
            <option value="">Select Company (Optional)</option>
            {companies.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
          <input
            type="text"
            placeholder="Role"
            className="input"
            value={formData.role}
            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
          />
          <select
            className="input"
            value={formData.type}
            onChange={(e) => setFormData({ ...formData, type: e.target.value as any })}
          >
            <option value="recruiter">Recruiter</option>
            <option value="alumni">Alumni</option>
            <option value="mentor">Mentor</option>
            <option value="employee">Employee</option>
            <option value="other">Other</option>
          </select>
          <textarea
            placeholder="Notes"
            className="input"
            rows={3}
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
          />
          <button type="submit" className="btn-primary">Save Contact</button>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {contacts.map((contact) => (
          <div key={contact.id} className="card">
            <h3 className="font-semibold text-lg">{contact.name}</h3>
            <p className="text-sm text-gray-600">{contact.role || contact.type}</p>
            {contact.companyId && (
              <p className="text-sm text-gray-500">{getCompanyName(contact.companyId)}</p>
            )}
            {contact.email && (
              <a href={`mailto:${contact.email}`} className="text-sm text-blue-600 hover:underline block mt-2">
                {contact.email}
              </a>
            )}
            {contact.phone && <p className="text-sm text-gray-600 mt-1">{contact.phone}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}
