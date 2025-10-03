import fs from 'fs';
import path from 'path';

const DATA_DIR = path.join(process.cwd(), 'data');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Generic JSON file operations
export async function readJsonFile<T>(filename: string): Promise<T[]> {
  const filePath = path.join(DATA_DIR, filename);

  try {
    if (!fs.existsSync(filePath)) {
      await writeJsonFile(filename, []);
      return [];
    }

    const data = await fs.promises.readFile(filePath, 'utf-8');
    return JSON.parse(data) as T[];
  } catch (error) {
    console.error(`Error reading ${filename}:`, error);
    return [];
  }
}

export async function writeJsonFile<T>(filename: string, data: T[]): Promise<void> {
  const filePath = path.join(DATA_DIR, filename);

  try {
    await fs.promises.writeFile(filePath, JSON.stringify(data, null, 2), 'utf-8');
  } catch (error) {
    console.error(`Error writing ${filename}:`, error);
    throw error;
  }
}

// Specific data access functions
export const db = {
  companies: {
    getAll: () => readJsonFile<any>('companies.json'),
    save: (data: any[]) => writeJsonFile('companies.json', data),
  },
  opportunities: {
    getAll: () => readJsonFile<any>('opportunities.json'),
    save: (data: any[]) => writeJsonFile('opportunities.json', data),
  },
  contacts: {
    getAll: () => readJsonFile<any>('contacts.json'),
    save: (data: any[]) => writeJsonFile('contacts.json', data),
  },
  interactions: {
    getAll: () => readJsonFile<any>('interactions.json'),
    save: (data: any[]) => writeJsonFile('interactions.json', data),
  },
  tasks: {
    getAll: () => readJsonFile<any>('tasks.json'),
    save: (data: any[]) => writeJsonFile('tasks.json', data),
  },
  interviews: {
    getAll: () => readJsonFile<any>('interviews.json'),
    save: (data: any[]) => writeJsonFile('interviews.json', data),
  },
  offers: {
    getAll: () => readJsonFile<any>('offers.json'),
    save: (data: any[]) => writeJsonFile('offers.json', data),
  },
  documents: {
    getAll: () => readJsonFile<any>('documents.json'),
    save: (data: any[]) => writeJsonFile('documents.json', data),
  },
  alerts: {
    getAll: () => readJsonFile<any>('alerts.json'),
    save: (data: any[]) => writeJsonFile('alerts.json', data),
  },
};

// Helper function to generate IDs
export function generateId(prefix: string): string {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}
