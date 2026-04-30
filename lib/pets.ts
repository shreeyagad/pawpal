import type { Pet, Species } from '@/types';

import { supabase } from './supabase';

type PetRow = {
  id: string;
  owner_id: string;
  name: string;
  species: Species;
  breed: string | null;
  birth_date: string | null;
  photo_url: string | null;
  created_at: string;
};

function fromRow(r: PetRow): Pet {
  return {
    id: r.id,
    ownerId: r.owner_id,
    name: r.name,
    species: r.species,
    breed: r.breed ?? undefined,
    birthDate: r.birth_date ?? undefined,
    photoUrl: r.photo_url ?? undefined,
    createdAt: r.created_at,
  };
}

export type PetInput = {
  name: string;
  species: Species;
  breed?: string;
  birthDate?: string;
  photoUrl?: string;
};

export async function listPets(): Promise<Pet[]> {
  const { data, error } = await supabase
    .from('pets')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw new Error(error.message);
  return (data ?? []).map(fromRow);
}

export async function getPet(id: string): Promise<Pet | null> {
  const { data, error } = await supabase
    .from('pets')
    .select('*')
    .eq('id', id)
    .maybeSingle();
  if (error) throw new Error(error.message);
  return data ? fromRow(data) : null;
}

export async function createPet(input: PetInput, ownerId: string): Promise<Pet> {
  const { data, error } = await supabase
    .from('pets')
    .insert({
      owner_id: ownerId,
      name: input.name,
      species: input.species,
      breed: input.breed ?? null,
      birth_date: input.birthDate ?? null,
      photo_url: input.photoUrl ?? null,
    })
    .select('*')
    .single();
  if (error) throw new Error(error.message);
  return fromRow(data);
}

export async function updatePet(id: string, input: PetInput): Promise<Pet> {
  const { data, error } = await supabase
    .from('pets')
    .update({
      name: input.name,
      species: input.species,
      breed: input.breed ?? null,
      birth_date: input.birthDate ?? null,
      photo_url: input.photoUrl ?? null,
    })
    .eq('id', id)
    .select('*')
    .single();
  if (error) throw new Error(error.message);
  return fromRow(data);
}

export async function deletePet(id: string): Promise<void> {
  const { error } = await supabase.from('pets').delete().eq('id', id);
  if (error) throw new Error(error.message);
}
