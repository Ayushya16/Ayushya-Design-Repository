import { json, isAuthed } from '../_lib.js';

export async function GET(request) {
  return json({ authed: isAuthed(request) });
}
