import dotenv from 'dotenv';
import { createClient } from '@supabase/supabase-js'


dotenv.config();

console.log(process.env.SQL_URL);

export const supabase =createClient(process.env.SQL_URL,
    process.env.API_KEY
)



