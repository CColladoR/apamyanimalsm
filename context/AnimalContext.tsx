import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { Animal, AnimalStatus, MedicalStatus } from '../types';
import { ANIMALS as INITIAL_ANIMALS } from '../constants';
import { supabase } from '../lib/supabase';

interface AnimalRow {
  id: string;
  name: string;
  species: Animal['species'];
  breed: string;
  age: string;
  gender: Animal['gender'];
  size: string;
  image_url: string;
  image_scale: number | null;
  image_position: string | null;
  description: string;
  story: string;
  status: AnimalStatus;
  secondary_statuses: AnimalStatus[] | null;
  medical_status: MedicalStatus | null;
  updates: { date: string; content: string }[] | null;
  gallery_images: { url: string; caption?: string }[] | null;
  bonded_with_id: string | null;
  is_joint_adoption: boolean;
  adopted_year: number | null;
  sort_order: number;
}

const rowToAnimal = (row: AnimalRow): Animal => ({
  id: row.id,
  name: row.name,
  species: row.species,
  breed: row.breed,
  age: row.age,
  gender: row.gender,
  size: row.size,
  imageUrl: row.image_url,
  imageScale: row.image_scale ?? undefined,
  imagePosition: row.image_position ?? undefined,
  description: row.description,
  story: row.story,
  status: row.status,
  secondaryStatuses: row.secondary_statuses ?? undefined,
  medicalStatus: row.medical_status ?? undefined,
  updates: row.updates ?? undefined,
  galleryImages: row.gallery_images ?? undefined,
  bondedWithId: row.bonded_with_id ?? undefined,
  isJointAdoption: row.is_joint_adoption || undefined,
  adoptedYear: row.adopted_year ?? undefined,
});

const animalToRow = (animal: Animal, sortOrder?: number): Omit<AnimalRow, 'sort_order'> & { sort_order?: number } => ({
  id: animal.id,
  name: animal.name,
  species: animal.species,
  breed: animal.breed || '',
  age: animal.age || '',
  gender: animal.gender,
  size: animal.size || '',
  image_url: animal.imageUrl,
  image_scale: animal.imageScale ?? null,
  image_position: animal.imagePosition ?? null,
  description: animal.description || '',
  story: animal.story || '',
  status: animal.status,
  secondary_statuses: animal.secondaryStatuses ?? null,
  medical_status: animal.medicalStatus ?? null,
  updates: animal.updates ?? null,
  gallery_images: animal.galleryImages ?? null,
  bonded_with_id: animal.bondedWithId ?? null,
  is_joint_adoption: Boolean(animal.isJointAdoption),
  adopted_year: animal.adoptedYear ?? null,
  ...(sortOrder !== undefined ? { sort_order: sortOrder } : {}),
});

interface AnimalContextType {
  animals: Animal[];
  isLoading: boolean;
  addAnimal: (animal: Animal) => Promise<void>;
  updateAnimal: (updatedAnimal: Animal) => Promise<void>;
  deleteAnimal: (id: string) => Promise<void>;
  resetAnimals: () => Promise<void>;
}

const AnimalContext = createContext<AnimalContextType | undefined>(undefined);

export const AnimalProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Start with bundled catalog for instant first paint, then hydrate from Supabase
  const [animals, setAnimals] = useState<Animal[]>(INITIAL_ANIMALS);
  const [isLoading, setIsLoading] = useState(true);

  const fetchAnimals = useCallback(async () => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('animals')
        .select('*')
        .order('sort_order', { ascending: true })
        .order('created_at', { ascending: true });

      if (error) {
        console.error('Error loading animals from Supabase:', error.message);
        return;
      }

      if (data && data.length > 0) {
        setAnimals((data as AnimalRow[]).map(rowToAnimal));
      }
    } catch (error) {
      console.error('Unexpected error fetching animals:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAnimals();
  }, [fetchAnimals]);

  const addAnimal = async (animal: Animal) => {
    const previous = animals;
    setAnimals((prev) => [animal, ...prev]);

    const { error } = await supabase
      .from('animals')
      .insert(animalToRow(animal, -(Math.floor(Date.now() / 1000) - 1700000000)));

    if (error) {
      console.error('Error adding animal to Supabase:', error.message);
      setAnimals(previous);
      window.alert(`No se pudo guardar el animal en Supabase: ${error.message}`);
      return;
    }

    await fetchAnimals();
  };

  const updateAnimal = async (updatedAnimal: Animal) => {
    const previous = animals;
    setAnimals((prev) => prev.map((a) => (a.id === updatedAnimal.id ? updatedAnimal : a)));

    const { id, ...fields } = animalToRow(updatedAnimal);
    const { error } = await supabase
      .from('animals')
      .update(fields)
      .eq('id', id);

    if (error) {
      console.error('Error updating animal in Supabase:', error.message);
      setAnimals(previous);
      window.alert(`No se pudieron guardar los cambios en Supabase: ${error.message}`);
    }
  };

  const deleteAnimal = async (id: string) => {
    const previous = animals;
    setAnimals((prev) => prev.filter((a) => a.id !== id));

    const { error } = await supabase.from('animals').delete().eq('id', id);

    if (error) {
      console.error('Error deleting animal in Supabase:', error.message);
      setAnimals(previous);
      window.alert(`No se pudo eliminar el animal en Supabase: ${error.message}`);
    }
  };

  const resetAnimals = async () => {
    await fetchAnimals();
  };

  return (
    <AnimalContext.Provider
      value={{ animals, isLoading, addAnimal, updateAnimal, deleteAnimal, resetAnimals }}
    >
      {children}
    </AnimalContext.Provider>
  );
};

export const useAnimals = () => {
  const context = useContext(AnimalContext);
  if (context === undefined) {
    throw new Error('useAnimals must be used within an AnimalProvider');
  }
  return context;
};
