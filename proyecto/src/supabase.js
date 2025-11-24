// src/supabase.js
import { createClient } from '@supabase/supabase-js';
const supabaseUrl = 'https://xyxqljmrwddcrynhliia.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inh5eHFsam1yd2RkY3J5bmhsaWlhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM5Mzc0MjgsImV4cCI6MjA3OTUxMzQyOH0.06QGU3U1lkf2HiQXCKeN92aur8v0eusE-bd35NTDJKc';
export const supabase = createClient(supabaseUrl, supabaseKey);