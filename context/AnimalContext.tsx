import React, { createContext, useContext, useState, useEffect } from 'react';
import { Animal } from '../types';
import { ANIMALS as INITIAL_ANIMALS } from '../constants';

interface AnimalContextType {
  animals: Animal[];
  addAnimal: (animal: Animal) => void;
  updateAnimal: (updatedAnimal: Animal) => void;
  deleteAnimal: (id: string) => void;
  resetAnimals: () => void;
}

const AnimalContext = createContext<AnimalContextType | undefined>(undefined);

const STORAGE_KEY = 'apa_animals_v2';

export const AnimalProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Initialize with localStorage if available, otherwise use constant data
  const [animals, setAnimals] = useState<Animal[]>(() => {
    try {
      const savedAnimals = localStorage.getItem(STORAGE_KEY);
      if (savedAnimals) {
        let data = JSON.parse(savedAnimals);
        // Migration: Ensure Jengibre (id: 7) is marked as Adoptado
        data = data.map((a: Animal) => a.id === '7' ? { ...a, status: 'Adoptado' } : a);
        
        // Migration: Ensure Jade (id: 11) is marked as En Adopción
        data = data.map((a: Animal) => a.id === '11' ? { ...a, status: 'En Adopción' } : a);
        
        // Migration: Ensure Brie (id: 2 - also support name 'Bri' or 'Brie') is marked as Adoptada and has updates
        data = data.map((a: Animal) => (a.id === '2' || a.name === 'Bri' || a.name === 'Brie') ? { 
          ...a, 
          status: 'Adoptada', 
          description: (INITIAL_ANIMALS.find(ia => ia.id === '2')?.description || a.description),
          updates: (INITIAL_ANIMALS.find(ia => ia.id === '2')?.updates || a.updates)
        } : a);
        
        // Migration: Ensure Maíz (id: 1) is marked as Busca acogida urgente and has correct secondary statuses
        data = data.map((a: Animal) => a.id === '1' ? { 
          ...a, 
          status: 'Busca acogida urgente', 
          secondaryStatuses: ['En Adopción', 'En residencia'],
          description: (INITIAL_ANIMALS.find(ia => ia.id === '1')?.description || a.description) 
        } : a);
        
        // Migration: Ensure Matilde (id: 12) is added if not present or has the correct image
        const matildeIndex = data.findIndex((a: Animal) => a.id === '12');
        const matildeSource = INITIAL_ANIMALS.find(a => a.id === '12');
        if (matildeIndex === -1) {
          if (matildeSource) data.push(matildeSource);
        } else if (matildeSource) {
          // Update image if it's still the placeholder
          if (data[matildeIndex].imageUrl.includes('unsplash')) {
            data[matildeIndex].imageUrl = matildeSource.imageUrl;
          }
          // Update breed/capa
          data[matildeIndex].breed = matildeSource.breed;
          // Update status
          data[matildeIndex].status = 'Adoptada';
          // Update age and medicalStatus
          data[matildeIndex].age = matildeSource.age;
          data[matildeIndex].medicalStatus = matildeSource.medicalStatus;
        }

        // Migration: Ensure Tomás (id: 14) is correctly set up as a kitten (Gato) with the new story and medicalStatus
        const tomasIndex = data.findIndex((a: Animal) => a.id === '14');
        const tomasSource = INITIAL_ANIMALS.find(a => a.id === '14');
        if (tomasIndex !== -1 && tomasSource) {
          data[tomasIndex] = {
            ...data[tomasIndex],
            species: tomasSource.species,
            breed: tomasSource.breed,
            age: tomasSource.age,
            gender: tomasSource.gender,
            size: tomasSource.size,
            imageUrl: tomasSource.imageUrl,
            description: tomasSource.description,
            story: tomasSource.story,
            status: tomasSource.status,
            medicalStatus: tomasSource.medicalStatus
          };
        }

        // Migration: Ensure Nora (id: 15) is correctly updated with the new story, status, and baby properties
        const noraIndex = data.findIndex((a: Animal) => a.id === '15');
        const noraSource = INITIAL_ANIMALS.find(a => a.id === '15');
        if (noraIndex !== -1 && noraSource) {
          data[noraIndex] = {
            ...data[noraIndex],
            species: noraSource.species,
            breed: noraSource.breed,
            status: noraSource.status,
            age: noraSource.age,
            imageUrl: noraSource.imageUrl,
            description: noraSource.description,
            story: noraSource.story,
            medicalStatus: noraSource.medicalStatus
          };
        }

        // Migration: Ensure Susi (id: 13) is correctly updated with the new story, status, and kitten properties
        const susiIndex = data.findIndex((a: Animal) => a.id === '13');
        const susiSource = INITIAL_ANIMALS.find(a => a.id === '13');
        if (susiIndex !== -1 && susiSource) {
          data[susiIndex] = {
            ...data[susiIndex],
            species: susiSource.species,
            breed: susiSource.breed,
            status: susiSource.status,
            age: susiSource.age,
            imageUrl: susiSource.imageUrl,
            description: susiSource.description,
            story: susiSource.story,
            medicalStatus: susiSource.medicalStatus
          };
        }

        // Migration: Ensure Selva (id: 16) is updated with the correct status, image, story, age, description and medicalStatus
        const selvaIndex = data.findIndex((a: Animal) => a.id === '16');
        const selvaSource = INITIAL_ANIMALS.find(a => a.id === '16');
        if (selvaIndex !== -1 && selvaSource) {
          data[selvaIndex] = {
            ...data[selvaIndex],
            species: selvaSource.species,
            breed: selvaSource.breed,
            size: selvaSource.size,
            status: selvaSource.status,
            imageUrl: selvaSource.imageUrl,
            description: selvaSource.description,
            story: selvaSource.story,
            age: selvaSource.age,
            medicalStatus: selvaSource.medicalStatus
          };
        }

        // Migration: Ensure Irati / Hirati (id: 17) is updated with the correct status, image, story, description, age, and medicalStatus
        const iratiIndex = data.findIndex((a: Animal) => a.id === '17');
        const iratiSource = INITIAL_ANIMALS.find(a => a.id === '17');
        if (iratiIndex !== -1 && iratiSource) {
          data[iratiIndex] = {
            ...data[iratiIndex],
            species: iratiSource.species,
            breed: iratiSource.breed,
            status: iratiSource.status,
            imageUrl: iratiSource.imageUrl,
            story: iratiSource.story,
            description: iratiSource.description,
            age: iratiSource.age,
            medicalStatus: iratiSource.medicalStatus
          };
        }

        // Migration: Ensure Ona (id: 18) is updated with the correct description, story, status, and other fields
        const onaIndex = data.findIndex((a: Animal) => a.id === '18');
        const onaSource = INITIAL_ANIMALS.find(a => a.id === '18');
        if (onaIndex !== -1 && onaSource) {
          data[onaIndex] = {
            ...data[onaIndex],
            species: onaSource.species,
            breed: onaSource.breed,
            status: onaSource.status,
            imageUrl: onaSource.imageUrl,
            story: onaSource.story,
            description: onaSource.description,
            age: onaSource.age,
            medicalStatus: onaSource.medicalStatus
          };
        }

        // Migration: Ensure Brisa (id: 19) is updated with the correct description, story, status, and other fields
        const brisaIndex = data.findIndex((a: Animal) => a.id === '19');
        const brisaSource = INITIAL_ANIMALS.find(a => a.id === '19');
        if (brisaIndex !== -1 && brisaSource) {
          data[brisaIndex] = {
            ...data[brisaIndex],
            species: brisaSource.species,
            breed: brisaSource.breed,
            status: brisaSource.status,
            imageUrl: brisaSource.imageUrl,
            story: brisaSource.story,
            description: brisaSource.description,
            age: brisaSource.age,
            medicalStatus: brisaSource.medicalStatus
          };
        }

        // Migration: Ensure Lorca (id: 20) is updated with the correct description, story, status, and other fields
        const lorcaIndex = data.findIndex((a: Animal) => a.id === '20');
        const lorcaSource = INITIAL_ANIMALS.find(a => a.id === '20');
        if (lorcaIndex !== -1 && lorcaSource) {
          data[lorcaIndex] = {
            ...data[lorcaIndex],
            species: lorcaSource.species,
            breed: lorcaSource.breed,
            status: lorcaSource.status,
            imageUrl: lorcaSource.imageUrl,
            story: lorcaSource.story,
            description: lorcaSource.description,
            age: lorcaSource.age,
            gender: lorcaSource.gender,
            size: lorcaSource.size,
            medicalStatus: lorcaSource.medicalStatus
          };
        }

        // Migration: Ensure Luci (id: 21) is updated with the correct fields
        const luciIndex = data.findIndex((a: Animal) => a.id === '21');
        const luciSource = INITIAL_ANIMALS.find(a => a.id === '21');
        if (luciIndex !== -1 && luciSource) {
          data[luciIndex] = {
            ...data[luciIndex],
            species: luciSource.species,
            breed: luciSource.breed,
            status: luciSource.status,
            secondaryStatuses: luciSource.secondaryStatuses,
            imageUrl: luciSource.imageUrl,
            story: luciSource.story,
            description: luciSource.description,
            age: luciSource.age,
            gender: luciSource.gender,
            size: luciSource.size,
            medicalStatus: luciSource.medicalStatus
          };
        }

        // Migration: Purge removed animals Tofu (id: 23), Roma (id: 41) and Remo (id: 42) so they never appear even from cache
        data = data.filter((a: Animal) => a.id !== '23' && a.id !== '41' && a.id !== '42');

        // Migration: Ensure Sidra (5), Cava (6), Ana Mena (8), Coral (10), Selva (16), Irati (17), Ona (18), Brisa (19), Nikki (22), Marimar (24), Tom Holland (25), Mariah Carey (26), Camada Tres Salsas (27, 28, 29), Camada Blanca (30, 31, 32), Nuevas Bebitas (33, 34), Nuevos Hermanitos (35, 36, 37), Ratona (38), Nuevos Bebés (39, 40), Carbonara (43), Michigan (44), Rúcula (45) y Mulán & Mushu (46, 47) have updated image and details
        ['5', '6', '8', '10', '16', '17', '18', '19', '22', '24', '25', '26', '27', '28', '29', '30', '31', '32', '33', '34', '35', '36', '37', '38', '39', '40', '43', '44', '45', '46', '47'].forEach(id => {
          const idx = data.findIndex((a: Animal) => a.id === id);
          const source = INITIAL_ANIMALS.find(a => a.id === id);
          if (idx !== -1 && source) {
            data[idx] = {
              ...data[idx],
              name: source.name,
              imageUrl: source.imageUrl,
              imageScale: source.imageScale,
              imagePosition: source.imagePosition,
              description: source.description,
              story: source.story,
              status: source.status,
              medicalStatus: source.medicalStatus,
              age: source.age,
              gender: source.gender,
              size: source.size,
              species: source.species,
              breed: source.breed,
              galleryImages: source.galleryImages,
              bondedWithId: source.bondedWithId || undefined,
              isJointAdoption: source.isJointAdoption ? true : false,
              adoptedYear: source.adoptedYear
            };
            if (!source.isJointAdoption) {
              delete data[idx].bondedWithId;
              delete data[idx].isJointAdoption;
            }
          }
        });

        // Migration: Ensure all adopted and reserved animals have gender-adapted statuses
        data = data.map((a: Animal) => {
          if (a.gender === 'Hembra') {
            if (a.status === 'Adoptado') return { ...a, status: 'Adoptada' };
            if (a.status === 'Reservado') return { ...a, status: 'Reservada' };
          } else if (a.gender === 'Macho') {
            if (a.status === 'Adoptada') return { ...a, status: 'Adoptado' };
            if (a.status === 'Reservada') return { ...a, status: 'Reservado' };
          }
          return a;
        });

        // Migration: Ensure new animals are added if not present
        const newAnimalIds = ['13', '14', '15', '16', '17', '18', '19', '20', '21', '22', '24', '25', '26', '27', '28', '29', '30', '31', '32', '33', '34', '35', '36', '37', '38', '39', '40', '43', '44', '45', '46', '47'];
        newAnimalIds.forEach(id => {
          const hasAnimal = data.some((a: Animal) => a.id === id);
          if (!hasAnimal) {
            const sourceAnimal = INITIAL_ANIMALS.find(a => a.id === id);
            if (sourceAnimal) {
              data.push(sourceAnimal);
            }
          }
        });
        
        return data;
      }
      return INITIAL_ANIMALS;
    } catch (error) {
      console.error('Error loading animals from localStorage:', error);
      return INITIAL_ANIMALS;
    }
  });

  // Save to localStorage whenever animals state changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(animals));
    } catch (error) {
      console.error('Error saving animals to localStorage:', error);
    }
  }, [animals]);

  const addAnimal = (animal: Animal) => {
    setAnimals(prev => [animal, ...prev]);
  };

  const updateAnimal = (updatedAnimal: Animal) => {
    setAnimals(prev => prev.map(a => a.id === updatedAnimal.id ? updatedAnimal : a));
  };

  const deleteAnimal = (id: string) => {
    setAnimals(prev => prev.filter(a => a.id !== id));
  };

  const resetAnimals = () => {
    if (window.confirm('¿Estás seguro de que quieres restaurar los datos originales? Se perderán todos los cambios locales.')) {
      setAnimals(INITIAL_ANIMALS);
      localStorage.removeItem(STORAGE_KEY);
    }
  };

  return (
    <AnimalContext.Provider value={{ animals, addAnimal, updateAnimal, deleteAnimal, resetAnimals }}>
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