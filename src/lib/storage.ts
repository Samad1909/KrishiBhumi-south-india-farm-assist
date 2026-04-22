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
  _id?: string;
  id?: string;

  title: string;
  location: string;
  acres: number;
  price: number;

  type: 'sale' | 'lease';

  // NEW FIELDS
  yieldAmount?: string;
  yieldUnit?: string;
  phone?: string;

  imagePaths: string[];

  createdAt?: string;
  userId?: string;
}

function getStore<T>(key: string): T[] {
  try {
    return JSON.parse(localStorage.getItem(key) || '[]');
  } catch {
    return [];
  }
}

function setStore<T>(key: string, data: T[]) {
  localStorage.setItem(key, JSON.stringify(data));
}

const uid = () => crypto.randomUUID();


// -------------------- CHAT --------------------

export function getChatHistory(): ChatMessage[] {
  return getStore<ChatMessage>('chat_history');
}

export function addChatMessage(query: string, response: string): ChatMessage {
  const msg: ChatMessage = {
    id: uid(),
    userId: '1',
    query,
    response,
    timestamp: new Date().toISOString()
  };

  const history = getChatHistory();
  history.push(msg);
  setStore('chat_history', history);

  return msg;
}

export function clearChatHistory() {
  setStore('chat_history', []);
}


// -------------------- DISEASE SCAN --------------------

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


// -------------------- LISTINGS --------------------

function normalizeListing(l: any): Listing {
  return {
    ...l,
    id: l.id || l._id,
    imagePaths: l.imagePaths || (l.imagePath ? [l.imagePath] : [])
  };
}


export async function getListings(): Promise<Listing[]> {
  try {
    const res = await fetch("http://localhost:5001/api/listings");
    const data = await res.json();

    return data.map(normalizeListing);

  } catch (error) {
    console.log("Using local storage fallback");

    return getStore<Listing>('listings').map(normalizeListing);
  }
}


export async function addListing(
  listing: Omit<Listing, 'id' | 'createdAt'>
): Promise<Listing> {

  try {
    const response = await fetch("http://localhost:5001/api/listings", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(listing)
    });

    const data = await response.json();

    return normalizeListing(data);

  } catch (error) {

    // fallback to local storage
    const newListing: Listing = {
      ...listing,
      id: uid(),
      createdAt: new Date().toISOString()
    };

    const listings = getStore<Listing>('listings');
    listings.push(newListing);

    setStore('listings', listings);

    return newListing;
  }
}


export async function getListingById(
  id: string
): Promise<Listing | undefined> {

  const listings = await getListings();

  return listings.find(
    (l) => l.id === id || l._id === id
  );
}



// -------------------- PROFILE --------------------

export function getProfile(): User {

  const stored = localStorage.getItem('user_profile');

  if (stored) {
    const parsed = JSON.parse(stored);

    return {
      district: '',
      pincode: '',
      crops: [],
      ...parsed
    };
  }

  return {
    id: '1',
    name: 'Farmer',
    phone: '',
    location: '',
    district: '',
    pincode: '',
    crops: []
  };
}


export async function saveProfile(user: User) {

  try {
    const response = await fetch(
      "http://localhost:5001/api/profile",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(user)
      }
    );

    const data = await response.json();

    localStorage.setItem(
      "user_profile",
      JSON.stringify(data)
    );

    return data;

  } catch {

    localStorage.setItem(
      "user_profile",
      JSON.stringify(user)
    );

    return user;
  }
}