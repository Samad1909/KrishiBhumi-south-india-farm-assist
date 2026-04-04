// API layer — calls backend when available, falls back to localStorage

import * as storage from './storage';
import type { User, Listing, ChatMessage } from './storage';

const API_BASE = 'http://localhost:5000/api';

async function apiFetch<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${url}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json();
}

// ── Profile ──

export async function getProfile(): Promise<User> {
  try {
    const data = await apiFetch<any>('/profile');
    return {
      id: data._id || data.id || '1',
      name: data.name || '',
      phone: data.phone || '',
      location: data.location || '',
      district: data.district || '',
      pincode: data.pincode || '',
      crops: data.crops || [],
    };
  } catch {
    return storage.getProfile();
  }
}

export async function saveProfile(user: User): Promise<void> {
  try {
    await apiFetch('/profile', { method: 'POST', body: JSON.stringify(user) });
  } catch {
    // fallback
  }
  storage.saveProfile(user);
}

// ── Listings ──

export async function getListings(): Promise<Listing[]> {
  try {
    const data = await apiFetch<any[]>('/listings');
    return data.map((l) => ({
      id: l._id || l.id,
      title: l.title,
      location: l.location || '',
      acres: Number(l.acres) || 0,
      price: Number(l.price) || 0,
      type: l.type || 'sale',
      imagePaths: l.imagePaths || [],
      createdAt: l.createdAt || new Date().toISOString(),
    }));
  } catch {
    return storage.getListings();
  }
}

export async function addListing(listing: Omit<Listing, 'id' | 'createdAt'>): Promise<Listing> {
  try {
    const data = await apiFetch<any>('/listings', {
      method: 'POST',
      body: JSON.stringify(listing),
    });
    const created: Listing = {
      id: data._id || data.id,
      ...listing,
      createdAt: data.createdAt || new Date().toISOString(),
    };
    return created;
  } catch {
    return storage.addListing(listing);
  }
}

// ── Chat ──

export async function getChatHistory(): Promise<ChatMessage[]> {
  try {
    const data = await apiFetch<any[]>('/chat');
    return data.map((c) => ({
      id: c._id || c.id,
      userId: c.userId || '1',
      query: c.query,
      response: c.response,
      timestamp: c.timestamp || new Date().toISOString(),
    }));
  } catch {
    return storage.getChatHistory();
  }
}

export async function addChatMessage(query: string, response: string): Promise<ChatMessage> {
  const msg = storage.addChatMessage(query, response);
  try {
    await apiFetch('/chat', { method: 'POST', body: JSON.stringify({ query, response }) });
  } catch {
    // already saved locally
  }
  return msg;
}
