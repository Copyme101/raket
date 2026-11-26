/**
 * API base URL for the mobile app.
 *
 * Point this at whatever machine is running `backend/` during development
 * (your computer's LAN IP, not "localhost" - the phone/emulator can't
 * resolve that). Update it per machine, e.g.:
 *   export const API_BASE = "http://192.168.1.23:5000/api";
 *
 * Backend secrets (MONGODB_URI, JWT_SECRET, PORT) live in backend/.env
 *only - never hardcode them here or commit them anywhere in this file.
 */
export const API_BASE = "http://192.168.1.5:5000/api";
