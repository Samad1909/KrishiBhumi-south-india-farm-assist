// Local storage data access layer — easily replaceable with SQLite/API later

export interface User {
  id: string;
  name: string;
  phone: string;
  location: string;
  district?: string;
  pincode?: string;
  crops?: string[];
}

export interface ChatMessage {
  id: string;
  userId: string;
  query: string;
  response: string;
  timestamp: string;
}

export interface DiseaseScan {
  id: string;
  imagePath: string;
  prediction: string;
  confidence: number;
  timestamp: string;
}

export interface Listing {
  id: string;
  title: string;
  location: string;
  acres: number;
  price: number;
  type: 'sale' | 'lease';
  imagePath?: string;
  imagePaths: string[];
  createdAt: string;
  userId?: string;
}

function getStore<T>(key: string): T[] {
  try {
    return JSON.parse(localStorage.getItem(key) || '[]');
  } catch { return []; }
}

function setStore<T>(key: string, data: T[]) {
  localStorage.setItem(key, JSON.stringify(data));
}

const uid = () => crypto.randomUUID();

// Chat
export function getChatHistory(): ChatMessage[] {
  return getStore<ChatMessage>('chat_history');
}

export function addChatMessage(query: string, response: string): ChatMessage {
  const msg: ChatMessage = { id: uid(), userId: '1', query, response, timestamp: new Date().toISOString() };
  const history = getChatHistory();
  history.push(msg);
  setStore('chat_history', history);
  return msg;
}

export function clearChatHistory() {
  setStore('chat_history', []);
}

// Disease scans
export function getDiseaseScans(): DiseaseScan[] {
  return getStore<DiseaseScan>('disease_scans');
}

export function addDiseaseScan(scan: Omit<DiseaseScan, 'id'>): DiseaseScan {
  const s = { ...scan, id: uid() };
  const scans = getDiseaseScans();
  scans.push(s);
  setStore('disease_scans', scans);
  return s;
}

// Backward compat: normalize old listings missing imagePaths
function normalizeListing(l: any): Listing {
  return {
    ...l,
    imagePaths: l.imagePaths || (l.imagePath ? [l.imagePath] : []),
  };
}

// Listings
export function getListings(): Listing[] {
  return getStore<Listing>('listings').map(normalizeListing);
}

export function addListing(listing: Omit<Listing, 'id' | 'createdAt'>): Listing {
  const l = { ...listing, id: uid(), createdAt: new Date().toISOString() };
  const listings = getListings();
  listings.push(l);
  setStore('listings', listings);
  return l;
}

export function getListingById(id: string): Listing | undefined {
  return getListings().find(l => l.id === id);
}

// User profile
export function getProfile(): User {
  const stored = localStorage.getItem('user_profile');
  if (stored) {
    const parsed = JSON.parse(stored);
    return { district: '', pincode: '', crops: [], ...parsed };
  }
  return { id: '1', name: 'Farmer', phone: '', location: '', district: '', pincode: '', crops: [] };
}

export function saveProfile(user: User) {
  localStorage.setItem('user_profile', JSON.stringify(user));
}
