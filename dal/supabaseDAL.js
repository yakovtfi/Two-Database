import { supabase } from '../config/supabaseData.js';

export const createUser = async (username, password) => {
    const { data, error } = await supabase
        .from('users')
        .insert([{ username, password }])
        .select();

    if (error) throw new Error(error.message);
    return data[0];
};

export const getUserByUsername = async (username) => {
    const { data, error } = await supabase
        .from('users')
        .select('*')
        .eq('username', username)
        .single();

    if (error && error.code !== 'PGRST116') throw new Error(error.message);
    return data || null;
};

export const getUserById = async (id) => {
    const { data, error } = await supabase
        .from('users')
        .select('*')
        .eq('id', id)
        .single();

    if (error && error.code !== 'PGRST116') throw new Error(error.message);
    return data || null;
};

export const verifyUserCredentials = async (username, password) => {
    const user = await getUserByUsername(username);
    
    if (!user) return null;
    if (user.password !== password) return null;
    
    return user;
};
