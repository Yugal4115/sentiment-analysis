const STORAGE_KEY = 'sentiment_submissions';

export interface Submission {
  id: number;
  name: string;
  email: string;
  comment: string;
  language: string;
  sentiment: 'Positive' | 'Neutral' | 'Negative';
  confidence: number;
  date: string;
}

export const getSubmissions = (): Submission[] => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

export const saveSubmission = (submission: Omit<Submission, 'id' | 'date'>) => {
  const submissions = getSubmissions();
  const newSubmission: Submission = {
    ...submission,
    id: Date.now(),
    date: new Date().toLocaleString(),
  };
  submissions.unshift(newSubmission);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(submissions));
};

// Initialize with some mock data if empty
export const initStorage = () => {
  if (!localStorage.getItem(STORAGE_KEY)) {
    const mockData: Submission[] = [
      { id: 1, name: 'Rahul Sharma', email: 'rahul@example.com', comment: 'The new tax portal is very confusing to navigate.', language: 'English', sentiment: 'Negative', confidence: 92, date: '2026-03-13 10:30 AM' },
      { id: 2, name: 'Priya Patel', email: 'priya@example.com', comment: 'Excellent initiative by the government. Process was smooth.', language: 'English', sentiment: 'Positive', confidence: 98, date: '2026-03-13 09:15 AM' },
    ];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(mockData));
  }
};
