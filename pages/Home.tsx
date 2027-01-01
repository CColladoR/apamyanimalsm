import React, { useState, useMemo, useRef, useEffect } from 'react';
import { AnimalCard } from '../components/AnimalCard';
import { JointAnimalCard } from '../components/JointAnimalCard';
import { Link } from 'react-router-dom';
import { 
  HeartHandshake, Dog, Cat, LayoutGrid, Star, Quote, 
  ExternalLink, Instagram, Activity,
  AlertCircle, Clock, Home as HomeIcon, Building2, Bookmark, Heart,
  ChevronDown, Filter, XCircle, Sparkles, Grip, List, Plus, RefreshCw,
  ChevronLeft, ChevronRight, CalendarDays, Search, X, Maximize2, History, Calendar,
  PartyPopper, Users
} from 'lucide-react';
import { useAnimals } from '../context/AnimalContext';
import { useAuth } from '../context/AuthContext';
import { AnimalFormModal } from '../components/AnimalFormModal';
import { Animal } from '../types';
import { getWeeklyReviews, GOOGLE_REVIEWS_URL, ALL_REVIEWS } from '../data/reviews';
import { AdoptedConfetti } from '../components/AdoptedConfetti';
import { formatAnimalStatus } from '../constants';

export const Home: React.FC = () => {
  const { animals, addAnimal, updateAnimal, resetAnimals } = useAnimals();
  const { isAuthenticated } = useAuth();
  
  const [activeCategory, setActiveCategory] = useState<'Todos' | 'Perro' | 'Gato'>('Todos');
  const [activeStatus, setActiveStatus] = useState<string>('Todos');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'detailed' | 'compact'>('compact');
  
  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAnimal, setEditingAnimal] = useState<Animal | null>(null);

  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleAddClick = () => {
    setEditingAnimal(null);
    setIsModalOpen(true);
  };

  const handleEditClick = (animal: Animal) => {
    setEditingAnimal(animal);
    setIsModalOpen(true);
  };

  const handleSaveAnimal = (animal: Animal) => {
    if (editingAnimal) {
      updateAnimal(animal);
    } else {
      addAnimal(animal);
    }
  };

  const adoptedAnimals = useMemo(() => {
    return animals.filter(a => a.status === 'Adoptado' || a.status === 'Adoptada');
  }, [animals]);

  const adopted2027Animals = useMemo(() => {
    return adoptedAnimals.filter(a => a.adoptedYear === 2027);
  }, [adoptedAnimals]);

  const adopted2026Animals = useMemo(() => {
    return adoptedAnimals.filter(a => (a.adoptedYear ?? 2026) === 2026);
  }, [adoptedAnimals]);

  // Finales Felices showcase & modal state
  const adoptedScrollRef = useRef<HTMLDivElement>(null);
  const [adoptedFilter, setAdoptedFilter] = useState<'Todos' | 'Perro' | 'Gato'>('Todos');
  const [isAdoptedModalOpen, setIsAdoptedModalOpen] = useState(false);
  const [adoptedModalYear, setAdoptedModalYear] = useState<2027 | 2026>(2026);
  const [adoptedSearchQuery, setAdoptedSearchQuery] = useState('');

  const adopted2027DogsCount = useMemo(() => adopted2027Animals.filter(a => a.species === 'Perro').length, [adopted2027Animals]);
  const adopted2027CatsCount = useMemo(() => adopted2027Animals.filter(a => a.species === 'Gato').length, [adopted2027Animals]);

  const activeModalAdoptedList = adoptedModalYear === 2027 ? adopted2027Animals : adopted2026Animals;

  const filteredAdopted2027Animals = useMemo(() => {
    return adopted2027Animals
      .filter(animal => adoptedFilter === 'Todos' || animal.species === adoptedFilter)
      .sort((a, b) => {
        if (a.bondedWithId === b.id) return -1;
        if (b.bondedWithId === a.id) return 1;
        return 0;
      });
  }, [adopted2027Animals, adoptedFilter]);

  const filteredModalAdoptedAnimals = useMemo(() => {
    return activeModalAdoptedList
      .filter(animal => {
        const matchesFilter = adoptedFilter === 'Todos' || animal.species === adoptedFilter;
        const matchesSearch = adoptedSearchQuery.trim() === '' || 
          animal.name.toLowerCase().includes(adoptedSearchQuery.toLowerCase()) ||
          (animal.breed && animal.breed.toLowerCase().includes(adoptedSearchQuery.toLowerCase()));
        return matchesFilter && matchesSearch;
      })
      .sort((a, b) => {
        // Keep bonded pairs together
        if (a.bondedWithId === b.id) return -1;
        if (b.bondedWithId === a.id) return 1;
        return 0;
      });
  }, [activeModalAdoptedList, adoptedFilter, adoptedSearchQuery]);

  const currentAssociationAnimals = useMemo(() => {
    return animals.filter(a => a.status !== 'Adoptado' && a.status !== 'Adoptada');
  }, [animals]);

  const urgentAnimals = useMemo(() => {
    return currentAssociationAnimals.filter(
      a => a.status === 'Crítico' || a.status === 'Busca acogida urgente'
    );
  }, [currentAssociationAnimals]);

  // Rescue stats by year interactive modal state
  const [selectedYearStat, setSelectedYearStat] = useState<number | null>(null);
  const [yearModalSearch, setYearModalSearch] = useState('');
  const [yearModalFilter, setYearModalFilter] = useState<'Todos' | 'Perro' | 'Gato'>('Todos');

  const filteredYearAnimals = useMemo(() => {
    if (selectedYearStat !== 2026 && selectedYearStat !== 2027) return [];
    const sourceList = selectedYearStat === 2027 ? currentAssociationAnimals : adopted2026Animals;
    return sourceList.filter(animal => {
      const matchesFilter = yearModalFilter === 'Todos' || animal.species === yearModalFilter;
      const matchesSearch = yearModalSearch.trim() === '' || 
        animal.name.toLowerCase().includes(yearModalSearch.toLowerCase()) ||
        (animal.breed && animal.breed.toLowerCase().includes(yearModalSearch.toLowerCase()));
      return matchesFilter && matchesSearch;
    });
  }, [adopted2026Animals, currentAssociationAnimals, selectedYearStat, yearModalFilter, yearModalSearch]);

  const filteredAnimals = useMemo(() => {
    const priority: Record<string, number> = {
      'En Adopción': 1,
      'Busca acogida urgente': 2,
      'Pronto en adopción': 3,
      'Crítico': 4,
      'En recuperación': 4,
      'En residencia': 5,
      'Reservado': 6,
      'Reservada': 6
    };

    const getPriority = (status: string) => priority[status] || 99;

    const normalizedQuery = searchQuery.trim().toLowerCase();

    return animals
      .filter(animal => animal.status !== 'Adoptado' && animal.status !== 'Adoptada')
      .filter(animal => {
        const matchesCategory = activeCategory === 'Todos' || animal.species === activeCategory;
        const matchesStatus = activeStatus === 'Todos' || 
          (activeStatus === 'AdopcionConjunta' && animal.isJointAdoption) ||
          animal.status === activeStatus || 
          (activeStatus === 'Reservado' && animal.status === 'Reservada') ||
          (animal.secondaryStatuses && animal.secondaryStatuses.includes(activeStatus as any));
        const partner = animal.bondedWithId ? animals.find(a => a.id === animal.bondedWithId) : undefined;
        const matchesSearch = normalizedQuery === '' ||
          animal.name.toLowerCase().includes(normalizedQuery) ||
          (animal.breed && animal.breed.toLowerCase().includes(normalizedQuery)) ||
          (partner && partner.name.toLowerCase().includes(normalizedQuery));
        return matchesCategory && matchesStatus && matchesSearch;
      })
      .sort((a, b) => {
        // 1. Status priority comes first for all animals (En Adopción -> Busca acogida urgente -> Pronto en adopción -> En residencia -> Reservados)
        const priorityDiff = getPriority(a.status) - getPriority(b.status);
        if (priorityDiff !== 0) return priorityDiff;

        // 2. Within the same status tier, joint adoptions come first
        const aIsJoint = Boolean(a.isJointAdoption);
        const bIsJoint = Boolean(b.isJointAdoption);
        if (aIsJoint !== bIsJoint) {
          return aIsJoint ? -1 : 1;
        }

        // 3. Group bonded pairs together
        if (a.bondedWithId === b.id) return -1;
        if (b.bondedWithId === a.id) return 1;

        return 0;
      });
  }, [activeCategory, activeStatus, searchQuery, animals]);

  const categories = [
    { id: 'Todos', label: 'Todos', icon: LayoutGrid },
    { id: 'Perro', label: 'Perros', icon: Dog },
    { id: 'Gato', label: 'Gatos', icon: Cat },
  ] as const;

  const statusCategories = [
    { id: 'Todos', label: 'Todos los estados', icon: LayoutGrid },
    { id: 'En Adopción', label: 'En adopción', icon: HomeIcon },
    { id: 'AdopcionConjunta', label: 'Adopción conjunta 🐾', icon: Users },
    { id: 'Busca acogida urgente', label: 'Busca acogida urgente', icon: AlertCircle },
    { id: 'Pronto en adopción', label: 'Pronto en adopción', icon: Clock },
    { id: 'Crítico', label: 'Crítico', icon: Activity },
    { id: 'En residencia', label: 'En residencia', icon: Building2 },
    { id: 'Reservado', label: 'Reservados', icon: Bookmark },
  ];

  const activeStatusObj = statusCategories.find(s => s.id === activeStatus);

  // Weekly rotating reviews state
  const [reviewWeekOffset, setReviewWeekOffset] = useState<number>(0);
  const weeklyReviewData = useMemo(() => {
    return getWeeklyReviews(reviewWeekOffset, 3);
  }, [reviewWeekOffset]);

  const RESCUE_STATS = [
    { year: 2021, count: 208 },
    { year: 2022, count: 206 },
    { year: 2023, count: 63 },
    { year: 2024, count: 71 },
    { year: 2025, count: 40 },
    { year: 2026, count: 44 },
    { year: 2027, count: currentAssociationAnimals.length },
  ];

  const maxStat = Math.max(...RESCUE_STATS.map(s => s.count));

  const GOOGLE_REVIEWS_URL = "https://www.google.com/search?q=APA.+Myanimalsm+Reseñas";

  return (
    <div className="min-h-screen relative overflow-x-clip w-full">
      {/* Hero Section */}
      <div className="bg-background dark:bg-stone-900 pt-12 pb-8 md:pt-24 md:pb-12 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-serif font-bold text-stone-800 dark:text-stone-100 mb-4 md:mb-6">
            Encuentra a tu <span className="text-primary">mejor amigo</span>
          </h1>
          <p className="text-base md:text-lg text-stone-600 dark:text-stone-300 max-w-2xl mx-auto mb-2 md:mb-4">
            En APA Myanimalsm luchamos cada día por dar una segunda oportunidad a quienes más lo necesitan, trabajando con amor para encontrarles el hogar que merecen. Adopta, no compres.
          </p>
        </div>
      </div>

      {/* Animal List Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12 overflow-x-clip">
        
        <div className="relative mb-6 md:mb-8 text-center">
          <div className="inline-flex flex-col items-center">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 dark:bg-teal-950/60 border border-teal-200/80 dark:border-teal-800/70 text-teal-700 dark:text-teal-300 text-[11px] font-bold uppercase tracking-widest mb-2 shadow-xs">
              <Heart size={11} className="fill-primary text-primary" />
              Buscan hogar
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold tracking-tight text-stone-800 dark:text-stone-100">
              En{' '}
              <span className="relative inline-block isolate text-primary">
                Adopción
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0.5 md:bottom-1 h-2.5 md:h-3 rounded-full bg-teal-200/70 dark:bg-teal-800/50 -z-10"
                />
              </span>
            </h2>
          </div>
          {isAuthenticated && (
            <div className="flex gap-2 justify-center sm:absolute sm:right-0 sm:top-1/2 sm:-translate-y-1/2 mt-3 sm:mt-0">
              <button 
                onClick={resetAnimals}
                className="bg-rose-100 hover:bg-rose-200 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300 px-4 py-2 rounded-xl font-bold text-sm shadow-sm flex items-center gap-2 transition-transform hover:scale-105"
                title="Sincronizar datos desde Supabase"
              >
                  <RefreshCw size={18} />
              </button>
              <button 
                onClick={handleAddClick}
                className="bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-xl font-bold text-sm shadow-md flex items-center gap-2 transition-transform hover:scale-105"
              >
                  <Plus size={18} />
                  Añadir Animal
              </button>
            </div>
          )}
        </div>

        {/* Urgent / Critical Spotlight Banner */}
        {urgentAnimals.length > 0 && (
          <div className="mb-4 bg-gradient-to-r from-rose-50 via-red-50/70 to-amber-50/60 dark:from-rose-950/30 dark:via-stone-900 dark:to-amber-950/20 border border-rose-200/80 dark:border-rose-900/50 rounded-2xl px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2.5 shadow-xs">
            <div className="flex items-center gap-2 text-xs font-bold text-rose-800 dark:text-rose-200">
              <span className="relative flex h-2.5 w-2.5 flex-shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-rose-600"></span>
              </span>
              <span>Casos urgentes que necesitan ayuda hoy:</span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {urgentAnimals.map((animal) => (
                <Link
                  key={animal.id}
                  to={`/animal/${animal.id}`}
                  className="inline-flex items-center gap-1.5 pl-1 pr-2.5 py-1 rounded-full bg-white dark:bg-stone-800 hover:bg-rose-100/70 dark:hover:bg-stone-700 border border-rose-200/80 dark:border-rose-900/50 text-xs font-bold text-stone-800 dark:text-stone-100 shadow-xs transition-all hover:-translate-y-0.5"
                >
                  <img
                    src={animal.imageUrl}
                    alt={animal.name}
                    className="w-5 h-5 rounded-full object-cover flex-shrink-0"
                  />
                  <span>{animal.name}</span>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold leading-none ${
                    animal.status === 'Crítico'
                      ? 'bg-red-100 text-red-700 dark:bg-red-950/60 dark:text-red-300'
                      : 'bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300'
                  }`}>
                    {animal.status === 'Crítico' ? 'Crítico' : 'Acogida urgente'}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Unified Filter Toolbar - Compact Single-Row on Desktop */}
        <div className="sticky top-[64px] md:top-20 z-40 bg-white/95 dark:bg-stone-900/95 backdrop-blur-md p-2.5 md:px-3.5 md:py-2.5 rounded-2xl border border-stone-200 dark:border-stone-800 shadow-md mb-6 flex flex-col lg:flex-row lg:items-center gap-2.5 lg:gap-2">
          
          {/* Categories */}
          <div className="flex overflow-x-auto pb-0.5 lg:pb-0 -mx-2.5 px-2.5 lg:mx-0 lg:px-0 scrollbar-hide gap-2 items-center flex-shrink-0">
               {categories.map((cat) => {
                const Icon = cat.icon;
                const isSelected = activeCategory === cat.id && activeStatus !== 'AdopcionConjunta';
                return (
                  <button
                    key={cat.id}
                    onClick={() => {
                      setActiveCategory(cat.id);
                      if (activeStatus === 'AdopcionConjunta') setActiveStatus('Todos');
                    }}
                    className={`
                      flex-shrink-0 flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold transition-all duration-200 border
                      ${isSelected 
                        ? 'bg-stone-800 dark:bg-stone-200 text-white dark:text-stone-900 border-stone-800 dark:border-stone-200 shadow-sm' 
                        : 'bg-white dark:bg-stone-800 text-stone-600 dark:text-stone-400 border-stone-200 dark:border-stone-700 hover:border-primary'}
                    `}
                  >
                    <Icon size={14} />
                    {cat.label}
                  </button>
                );
              })}

              <button
                onClick={() => {
                  if (activeStatus === 'AdopcionConjunta') {
                    setActiveStatus('Todos');
                  } else {
                    setActiveStatus('AdopcionConjunta');
                  }
                }}
                className={`
                  flex-shrink-0 flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold transition-all duration-200 border
                  ${activeStatus === 'AdopcionConjunta'
                    ? 'bg-gradient-to-r from-rose-500 to-pink-600 text-white border-transparent shadow-sm ring-2 ring-rose-300 dark:ring-rose-900'
                    : 'bg-rose-50/70 dark:bg-rose-950/30 text-rose-700 dark:text-rose-300 border-rose-200/80 dark:border-rose-900/50 hover:border-rose-300'}
                `}
              >
                <Heart size={13} className={activeStatus === 'AdopcionConjunta' ? 'fill-white' : 'fill-rose-500 text-rose-500'} />
                <span>Adopción Conjunta</span>
                <span className="text-[10px] bg-rose-200/80 dark:bg-rose-900/60 text-rose-800 dark:text-rose-200 px-1.5 py-0.5 rounded-full font-semibold leading-none">
                  Dúos
                </span>
              </button>
          </div>

          {/* Subtle Divider on Desktop */}
          <div className="hidden lg:block h-5 w-px bg-stone-200 dark:bg-stone-700 mx-0.5 flex-shrink-0" />

          {/* Status Filter, Search, Clear & View Toggle (Inline on Desktop, Second Row on Mobile/Tablet) */}
          <div className="flex items-end lg:items-center justify-between gap-2 flex-grow min-w-0">
            
            {/* Left: Status Filter + Search Input + Clear Button */}
            <div className="flex items-center gap-2 flex-grow min-w-0">
               <div className="relative flex-shrink-0 w-[138px] sm:w-[160px]" ref={dropdownRef}>
                 <button
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    className={`
                      w-full flex items-center justify-between gap-2 px-3.5 py-2 rounded-full text-xs font-bold transition-all shadow-xs border
                      ${activeStatus !== 'Todos' 
                        ? 'bg-teal-50 dark:bg-teal-900/20 text-teal-700 dark:text-teal-300 border-teal-200 dark:border-teal-800' 
                        : 'bg-white dark:bg-stone-800 text-stone-700 dark:text-stone-200 border-stone-200 dark:border-stone-700 hover:border-primary'}
                    `}
                 >
                    <div className="flex items-center gap-1.5 truncate">
                      <Filter size={13} className={activeStatus !== 'Todos' ? 'text-teal-600 flex-shrink-0' : 'text-stone-400 flex-shrink-0'} />
                      <span className="truncate">{activeStatus === 'Todos' ? 'Estado' : activeStatusObj?.label}</span>
                    </div>
                    <ChevronDown size={14} className={`flex-shrink-0 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
                 </button>

                 {isDropdownOpen && (
                    <div className="absolute top-full left-0 mt-2 w-64 bg-white dark:bg-stone-800 rounded-xl shadow-2xl border border-stone-100 dark:border-stone-700 overflow-hidden z-50 origin-top-left">
                        {statusCategories.map((status) => {
                          const Icon = status.icon;
                          const isSelected = activeStatus === status.id;
                          return (
                            <button
                                key={status.id}
                                onClick={() => {
                                    setActiveStatus(status.id);
                                    setIsDropdownOpen(false);
                                }}
                                className={`
                                  w-full text-left px-4 py-3 text-xs sm:text-sm flex items-center gap-3 transition-colors border-b border-stone-50 dark:border-stone-700/50 last:border-0
                                  ${isSelected 
                                    ? 'bg-teal-50 dark:bg-teal-900/20 text-teal-700 dark:text-teal-300 font-bold' 
                                    : 'text-stone-700 dark:text-stone-300 hover:bg-stone-50 dark:hover:bg-stone-700/50'}
                                `}
                            >
                                 {Icon && <Icon size={15} className={isSelected ? 'text-teal-600 dark:text-teal-400' : 'text-stone-400'} />}
                                 {status.label}
                                 {isSelected && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-teal-500" />}
                            </button>
                          );
                        })}
                    </div>
                 )}
               </div>

               {/* Search by name or breed */}
               <div className="relative flex-grow min-w-0 sm:max-w-[200px] xl:max-w-[240px]">
                 <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 pointer-events-none" />
                 <input
                   type="text"
                   value={searchQuery}
                   onChange={(e) => setSearchQuery(e.target.value)}
                   placeholder="Buscar nombre..."
                   aria-label="Buscar animal por nombre o raza"
                   className="w-full pl-8 pr-7 py-2 rounded-full text-xs bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-200 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all"
                 />
                 {searchQuery && (
                   <button
                     onClick={() => setSearchQuery('')}
                     className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 dark:hover:text-stone-200"
                     aria-label="Borrar búsqueda"
                   >
                     <X size={13} />
                   </button>
                 )}
               </div>

               {(activeCategory !== 'Todos' || activeStatus !== 'Todos' || searchQuery.trim() !== '') && (
                  <button 
                    onClick={() => { setActiveCategory('Todos'); setActiveStatus('Todos'); setSearchQuery(''); }}
                    className="flex-shrink-0 p-2 rounded-full bg-rose-50 dark:bg-rose-900/20 text-rose-600 dark:text-rose-400 hover:bg-rose-100 transition-colors"
                    title="Limpiar filtros"
                    aria-label="Limpiar filtros"
                  >
                    <XCircle size={16} />
                  </button>
               )}
            </div>

            {/* Right (Mobile): View Toggle Stacked */}
            <div className="flex flex-col items-center gap-1 sm:hidden flex-shrink-0">
                <span className="text-[9px] font-bold text-stone-400 uppercase tracking-widest leading-none">Vista</span>
                <div className="flex items-center bg-stone-100 dark:bg-stone-800 p-1 rounded-xl border border-stone-200 dark:border-stone-700">
                    <button 
                      onClick={() => setViewMode('detailed')}
                      className={`p-1.5 rounded-lg transition-all ${viewMode === 'detailed' ? 'bg-white dark:bg-stone-700 text-primary shadow-sm' : 'text-stone-400'}`}
                    >
                      <List size={16} />
                    </button>
                    <button 
                      onClick={() => setViewMode('compact')}
                      className={`p-1.5 rounded-lg transition-all ${viewMode === 'compact' ? 'bg-white dark:bg-stone-700 text-primary shadow-sm' : 'text-stone-400'}`}
                    >
                      <Grip size={16} />
                    </button>
                </div>
            </div>

            {/* Right (Desktop): View Toggle */}
            <div className="hidden sm:flex items-center bg-stone-100 dark:bg-stone-800 p-1 rounded-xl border border-stone-200 dark:border-stone-700 ml-auto flex-shrink-0">
                <button 
                  onClick={() => setViewMode('detailed')}
                  className={`p-1.5 rounded-lg transition-all ${viewMode === 'detailed' ? 'bg-white dark:bg-stone-700 text-primary shadow-sm' : 'text-stone-400 hover:text-stone-600'}`}
                  title="Vista Detallada"
                >
                  <List size={16} />
                </button>
                <button 
                  onClick={() => setViewMode('compact')}
                  className={`p-1.5 rounded-lg transition-all ${viewMode === 'compact' ? 'bg-white dark:bg-stone-700 text-primary shadow-sm' : 'text-stone-400 hover:text-stone-600'}`}
                  title="Vista Cuadrícula"
                >
                  <Grip size={16} />
                </button>
            </div>
          </div>
        </div>

        <div className="mb-6 text-stone-500 dark:text-stone-400 text-xs font-bold flex items-center gap-2">
          <div className="h-px bg-stone-200 dark:bg-stone-800 flex-grow"></div>
          <span className="uppercase tracking-wider">
            {filteredAnimals.length} {filteredAnimals.length === 1 ? 'animal te espera' : 'animales te esperan'}
          </span>
          <div className="h-px bg-stone-200 dark:bg-stone-800 flex-grow"></div>
        </div>
        
        {filteredAnimals.length > 0 ? (
          <div className={`grid gap-4 md:gap-8 ${
            viewMode === 'detailed' 
              ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' 
              : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5'
          }`}>
            {(() => {
              const renderedBondedIds = new Set<string>();
              return filteredAnimals.map(animal => {
                if (renderedBondedIds.has(animal.id)) {
                  return null;
                }

                if (animal.isJointAdoption && animal.bondedWithId) {
                  const partner = animals.find(a => a.id === animal.bondedWithId);
                  if (partner) {
                    renderedBondedIds.add(partner.id);
                    return (
                      <JointAnimalCard 
                        key={`joint-${animal.id}-${partner.id}`} 
                        primaryAnimal={animal} 
                        partnerAnimal={partner} 
                        compact={viewMode === 'compact'} 
                      />
                    );
                  }
                }

                return (
                  <AnimalCard 
                    key={animal.id} 
                    animal={animal} 
                    compact={viewMode === 'compact'} 
                    onEdit={handleEditClick}
                  />
                );
              });
            })()}
          </div>
        ) : (
          <div className="text-center py-16 bg-stone-50 dark:bg-stone-900/50 rounded-3xl border border-stone-100 dark:border-stone-800 border-dashed">
            <div className="text-4xl mb-4">🔍</div>
            <h3 className="text-xl font-bold text-stone-800 dark:text-stone-100 mb-2">No hay resultados</h3>
            <p className="text-stone-600 dark:text-stone-400 mb-6">Prueba con otros filtros o borra los actuales.</p>
            <button 
              onClick={() => { setActiveCategory('Todos'); setActiveStatus('Todos'); setSearchQuery(''); }}
              className="bg-primary text-white px-6 py-2 rounded-full font-bold text-sm shadow-md"
            >
              Ver todos los animales
            </button>
          </div>
        )}
      </div>

      {/* Finales Felices Section - Modern Horizontal Showcase */}
      <section className="bg-gradient-to-b from-stone-50 via-white to-stone-50 dark:from-stone-950 dark:via-stone-900/60 dark:to-stone-950 py-10 md:py-14 border-y border-stone-200/80 dark:border-stone-800 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header with Title & Action Controls */}
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-stone-800 dark:text-stone-100 flex items-center justify-center gap-2.5">
              <span>Finales Felices</span>
              <span className="text-xs md:text-sm font-sans font-semibold px-2.5 py-0.5 rounded-full bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 border border-teal-200/80 dark:border-teal-800 align-middle">
                2027
              </span>
            </h2>
            <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400 mt-1 max-w-xl mx-auto">
              {adopted2027Animals.length > 0
                ? 'Cada uno de ellos ya duerme seguro en su hogar definitivo. Desliza para conocer a todos los peludos que han cambiado su destino en 2027.'
                : 'Comenzamos un nuevo año con las mismas ganas de cambiar vidas y llenar nuevos hogares de ronroneos y patitas felices.'}
            </p>

            {/* Controls: only shown when 2027 has adoptions */}
            {adopted2027Animals.length > 0 && (
              <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
                {/* Species Pills */}
                <div className="inline-flex p-1 bg-stone-100 dark:bg-stone-800/80 rounded-full border border-stone-200/60 dark:border-stone-700/60 text-xs">
                  <button
                    onClick={() => setAdoptedFilter(prev => prev === 'Perro' ? 'Todos' : 'Perro')}
                    className={`px-3 py-1 rounded-full font-semibold transition-all ${
                      adoptedFilter === 'Perro'
                        ? 'bg-white dark:bg-stone-700 text-primary dark:text-stone-100 shadow-xs'
                        : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200'
                    }`}
                  >
                    🐕 Perros ({adopted2027DogsCount})
                  </button>
                  <button
                    onClick={() => setAdoptedFilter(prev => prev === 'Gato' ? 'Todos' : 'Gato')}
                    className={`px-3 py-1 rounded-full font-semibold transition-all ${
                      adoptedFilter === 'Gato'
                        ? 'bg-white dark:bg-stone-700 text-primary dark:text-stone-100 shadow-xs'
                        : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200'
                    }`}
                  >
                    🐈 Gatos ({adopted2027CatsCount})
                  </button>
                </div>

                {/* View all 2027 modal button */}
                <button
                  onClick={() => {
                    setAdoptedModalYear(2027);
                    setAdoptedFilter('Todos');
                    setAdoptedSearchQuery('');
                    setIsAdoptedModalOpen(true);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white dark:bg-stone-800 hover:bg-stone-100 dark:hover:bg-stone-700 text-stone-700 dark:text-stone-200 rounded-full border border-stone-200 dark:border-stone-700 text-xs font-semibold shadow-xs transition-all"
                  title="Extender y abrir galería de adoptados 2027"
                  aria-label="Abrir galería de adoptados 2027"
                >
                  <Maximize2 size={13} className="text-primary" />
                  <span className="hidden sm:inline">Extender galería</span>
                  <span>({adopted2027Animals.length})</span>
                </button>

                {adopted2026Animals.length > 0 && (
                  <button
                    onClick={() => {
                      setAdoptedModalYear(2026);
                      setAdoptedFilter('Todos');
                      setAdoptedSearchQuery('');
                      setIsAdoptedModalOpen(true);
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-stone-100/80 dark:bg-stone-800/80 hover:bg-stone-200/80 dark:hover:bg-stone-700 text-stone-600 dark:text-stone-300 rounded-full border border-stone-200/80 dark:border-stone-700 text-xs font-semibold transition-all"
                  >
                    <History size={13} className="text-stone-500" />
                    <span>Recuerdos 2026 ({adopted2026Animals.length})</span>
                  </button>
                )}
              </div>
            )}
          </div>

          {/* 2027 Provisional Warm Message OR 2027 Showcase Carousel */}
          {adopted2027Animals.length === 0 ? (
            <div className="max-w-2xl mx-auto bg-white dark:bg-stone-900/80 rounded-3xl border border-stone-200/80 dark:border-stone-800 shadow-sm p-6 sm:p-8 text-center relative overflow-hidden">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-teal-50 to-rose-50 dark:from-teal-950/60 dark:to-rose-950/50 border border-teal-100 dark:border-teal-900/50 text-primary mx-auto mb-4 flex items-center justify-center shadow-xs">
                <Sparkles size={26} className="text-teal-600 dark:text-teal-400" />
              </div>

              <h3 className="font-serif font-bold text-xl sm:text-2xl text-stone-800 dark:text-stone-100 mb-2">
                ¡Estrenamos 2027 esperando al primer final feliz!
              </h3>

              <p className="text-sm text-stone-600 dark:text-stone-300 leading-relaxed max-w-lg mx-auto mb-5">
                Muy pronto este rinconcito volverá a llenarse de despedidas felices y familias definitivas. Mientras tanto, nos llena el corazón recordar que en <strong className="text-stone-800 dark:text-stone-100">2026 conseguimos {adopted2026Animals.length} finales felices</strong> que hoy duermen calentitos y queridos en sus hogares.
              </p>

              {adopted2026Animals.length > 0 && (
                <button
                  onClick={() => {
                    setAdoptedModalYear(2026);
                    setAdoptedFilter('Todos');
                    setAdoptedSearchQuery('');
                    setIsAdoptedModalOpen(true);
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary hover:bg-primary/90 text-white rounded-full text-xs sm:text-sm font-bold shadow-md transition-all hover:scale-[1.02] active:scale-95"
                >
                  <Heart size={15} className="fill-white/90" />
                  <span>Recordar los {adopted2026Animals.length} finales felices de 2026</span>
                </button>
              )}
            </div>
          ) : filteredAdopted2027Animals.length > 0 ? (
            <>
              <div 
                ref={adoptedScrollRef}
                className="flex overflow-x-auto gap-4 sm:gap-5 pb-4 pt-1 px-1 snap-x snap-mandatory scrollbar-hide scroll-smooth"
              >
                {filteredAdopted2027Animals.map((animal) => (
                  <Link 
                    key={animal.id} 
                    to={`/animal/${animal.id}`}
                    className="group flex-shrink-0 snap-start w-44 sm:w-52 md:w-56 h-64 sm:h-72 rounded-3xl overflow-hidden relative border border-stone-200/80 dark:border-stone-800 bg-stone-100 dark:bg-stone-800 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 block"
                  >
                    {/* Background original animal photo without any darkening filter */}
                    <img 
                      src={animal.imageUrl} 
                      alt={animal.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />

                    {/* Discreet elegant confetti overlay */}
                    <AdoptedConfetti />

                    {/* Top status badges */}
                    <div className="absolute top-3 inset-x-3 flex justify-between items-center z-20 pointer-events-none">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-1 text-white text-[10px] font-bold rounded-full shadow-md ${
                        animal.isJointAdoption
                          ? 'bg-gradient-to-r from-emerald-600 to-rose-600 ring-1 ring-white/30'
                          : 'bg-emerald-600'
                      }`}>
                        {animal.isJointAdoption ? (
                          <>
                            <Heart size={10} className="fill-white" />
                            <span>Adopción Conjunta</span>
                          </>
                        ) : (
                          <>
                            <Sparkles size={11} className="text-amber-200 fill-amber-200" />
                            <span>{animal.gender === 'Hembra' ? 'Adoptada' : 'Adoptado'}</span>
                          </>
                        )}
                      </span>
                      <span className="px-2 py-0.5 bg-white/95 dark:bg-stone-900/90 text-stone-700 dark:text-stone-200 text-[10px] font-semibold rounded-full shadow-sm border border-stone-200/60 dark:border-stone-700/60 backdrop-blur-xs">
                        {animal.species === 'Perro' ? '🐕' : '🐈'}
                      </span>
                    </div>

                    {/* Floating elegant bottom label leaving 100% of the photo bright & clear */}
                    <div className="absolute bottom-2.5 inset-x-2.5 p-2.5 sm:p-3 rounded-2xl bg-white/95 dark:bg-stone-900/95 backdrop-blur-md border border-stone-200/80 dark:border-stone-700/80 shadow-md transition-transform group-hover:-translate-y-0.5 z-20 pointer-events-none">
                      <div className="flex items-center justify-between gap-1">
                        <h4 className="font-serif font-bold text-stone-800 dark:text-stone-100 text-sm sm:text-base group-hover:text-primary transition-colors truncate">
                          {animal.name}
                        </h4>
                        <span className="text-[10px] text-teal-600 dark:text-teal-400 font-semibold group-hover:translate-x-0.5 transition-transform flex-shrink-0">
                          Ver ficha →
                        </span>
                      </div>
                      {animal.isJointAdoption && animal.bondedWithId ? (
                        <p className="text-[11px] text-rose-600 dark:text-rose-400 font-bold truncate mt-0.5 flex items-center gap-1">
                          <Heart size={11} className="fill-rose-500 text-rose-500 flex-shrink-0" />
                          <span className="truncate">
                            {animal.gender === 'Macho' ? 'Adoptado' : 'Adoptada'} junto a {animals.find(a => a.id === animal.bondedWithId)?.name || (animal.gender === 'Macho' ? 'su compañero' : 'su compañera')}
                          </span>
                        </p>
                      ) : (
                        <p className="text-[11px] text-stone-500 dark:text-stone-400 truncate mt-0.5">
                          {animal.breed || (animal.species === 'Perro' ? 'Mestizo' : 'Común')} {animal.age ? `• ${animal.age}` : ''}
                        </p>
                      )}
                    </div>
                  </Link>
                ))}
              </div>

              {/* Quick helper indicator */}
              <div className="flex items-center justify-center mt-3 px-1 text-xs text-stone-400 dark:text-stone-500">
                <span className="flex items-center gap-1 text-[11px]">
                  <span>← Desliza horizontalmente para explorar todos los finales felices →</span>
                </span>
              </div>
            </>
          ) : (
            <div className="text-center py-10 bg-white dark:bg-stone-800/50 rounded-2xl border border-stone-200/60 dark:border-stone-800">
              <p className="text-stone-500 text-sm">No hay animales en este filtro.</p>
              <button
                onClick={() => setAdoptedFilter('Todos')}
                className="mt-2 text-primary text-xs font-bold hover:underline"
              >
                Ver todos los {adopted2027Animals.length} animales adoptados en 2027
              </button>
            </div>
          )}
        </div>

        {/* Full Adopted Animals Gallery Modal */}
        {isAdoptedModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
            <div className="bg-white dark:bg-stone-900 rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden border border-stone-200 dark:border-stone-800">
              {/* Modal Header */}
              <div className="p-5 sm:p-6 border-b border-stone-100 dark:border-stone-800 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-full bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 flex items-center justify-center">
                    <Heart size={20} className="fill-emerald-600" />
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-xl text-stone-800 dark:text-stone-100 flex items-center gap-2">
                      <span>Galería de Finales Felices</span>
                      <span className="text-xs font-sans font-semibold px-2 py-0.5 rounded-full bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300 border border-stone-200 dark:border-stone-700">
                        {adoptedModalYear}
                      </span>
                    </h3>
                    <p className="text-xs text-stone-500 dark:text-stone-400">
                      {activeModalAdoptedList.length} historias con final feliz en {adoptedModalYear} en APA Myanimalsm
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setIsAdoptedModalOpen(false);
                    setAdoptedSearchQuery('');
                  }}
                  className="p-2 rounded-full hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-500 hover:text-stone-800 dark:hover:text-stone-200 transition-colors"
                  aria-label="Cerrar galería"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Modal Search & Filters */}
              <div className="p-4 sm:px-6 bg-stone-50 dark:bg-stone-900/50 border-b border-stone-100 dark:border-stone-800 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
                {/* Search input */}
                <div className="relative flex-grow max-w-md">
                  <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
                  <input
                    type="text"
                    placeholder="Buscar por nombre o raza..."
                    value={adoptedSearchQuery}
                    onChange={(e) => setAdoptedSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-8 py-2 text-xs sm:text-sm bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-full text-stone-800 dark:text-stone-100 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  {adoptedSearchQuery && (
                    <button
                      onClick={() => setAdoptedSearchQuery('')}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600"
                    >
                      <X size={14} />
                    </button>
                  )}
                </div>

                {/* Species filter pills */}
                <div className="inline-flex p-1 bg-stone-200/60 dark:bg-stone-800 rounded-full text-xs self-start sm:self-auto">
                  <button
                    onClick={() => setAdoptedFilter('Todos')}
                    className={`px-3 py-1 rounded-full font-semibold transition-all ${
                      adoptedFilter === 'Todos'
                        ? 'bg-white dark:bg-stone-700 text-primary dark:text-stone-100 shadow-xs'
                        : 'text-stone-600 dark:text-stone-400'
                    }`}
                  >
                    Todos ({activeModalAdoptedList.length})
                  </button>
                  <button
                    onClick={() => setAdoptedFilter('Perro')}
                    className={`px-3 py-1 rounded-full font-semibold transition-all ${
                      adoptedFilter === 'Perro'
                        ? 'bg-white dark:bg-stone-700 text-primary dark:text-stone-100 shadow-xs'
                        : 'text-stone-600 dark:text-stone-400'
                    }`}
                  >
                    🐕 Perros
                  </button>
                  <button
                    onClick={() => setAdoptedFilter('Gato')}
                    className={`px-3 py-1 rounded-full font-semibold transition-all ${
                      adoptedFilter === 'Gato'
                        ? 'bg-white dark:bg-stone-700 text-primary dark:text-stone-100 shadow-xs'
                        : 'text-stone-600 dark:text-stone-400'
                    }`}
                  >
                    🐈 Gatos
                  </button>
                </div>
              </div>

              {/* Modal Grid of Adopted Animals */}
              <div className="p-4 sm:p-6 overflow-y-auto max-h-[60vh] scrollbar-thin">
                {filteredModalAdoptedAnimals.length > 0 ? (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                    {filteredModalAdoptedAnimals.map((animal) => (
                      <Link
                        key={animal.id}
                        to={`/animal/${animal.id}`}
                        onClick={() => setIsAdoptedModalOpen(false)}
                        className="group bg-stone-50 dark:bg-stone-800/80 rounded-2xl overflow-hidden border border-stone-200/70 dark:border-stone-700/70 hover:shadow-lg transition-all duration-300 flex flex-col"
                      >
                        <div className="relative h-36 sm:h-44 overflow-hidden bg-stone-100 dark:bg-stone-800">
                          <img
                            src={animal.imageUrl}
                            alt={animal.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            loading="lazy"
                          />
                          {/* Discreet elegant confetti overlay */}
                          <AdoptedConfetti />
                          <div className="absolute top-2 left-2 z-20 pointer-events-none">
                            <span className={`inline-flex items-center gap-1 px-2 py-0.5 text-white text-[9px] font-bold rounded-full shadow-xs ${
                              animal.isJointAdoption ? 'bg-gradient-to-r from-emerald-600 to-rose-600' : 'bg-emerald-600'
                            }`}>
                              {animal.isJointAdoption ? (
                                <>
                                  <Heart size={8} className="fill-white" /> Adopción Conjunta
                                </>
                              ) : (
                                <>
                                  <Sparkles size={8} className="text-amber-200 fill-amber-200" /> {animal.gender === 'Hembra' ? 'Adoptada' : 'Adoptado'}
                                </>
                              )}
                            </span>
                          </div>
                          <div className="absolute top-2 right-2 z-20 pointer-events-none">
                            <span className="px-1.5 py-0.5 bg-white/95 dark:bg-stone-900/90 text-stone-700 dark:text-stone-200 text-[10px] rounded-full shadow-xs border border-stone-200/50 dark:border-stone-700/50">
                              {animal.species === 'Perro' ? '🐕' : '🐈'}
                            </span>
                          </div>
                        </div>
                        <div className="p-3 flex flex-col flex-grow">
                          <h4 className="font-bold text-stone-800 dark:text-stone-100 text-sm group-hover:text-primary transition-colors truncate">
                            {animal.name}
                          </h4>
                          {animal.isJointAdoption && animal.bondedWithId ? (
                            <p className="text-[11px] text-rose-600 dark:text-rose-400 font-bold truncate mb-2 flex items-center gap-1">
                              <Heart size={10} className="fill-rose-500 text-rose-500 flex-shrink-0" />
                              <span className="truncate">
                                {animal.gender === 'Macho' ? 'Adoptado' : 'Adoptada'} junto a {animals.find(a => a.id === animal.bondedWithId)?.name || (animal.gender === 'Macho' ? 'su compañero' : 'su compañera')}
                              </span>
                            </p>
                          ) : (
                            <p className="text-[11px] text-stone-500 dark:text-stone-400 truncate mb-2">
                              {animal.breed || animal.species}
                            </p>
                          )}
                          <span className="mt-auto text-[10px] text-primary dark:text-teal-400 font-semibold group-hover:underline">
                            Ver ficha completa →
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <p className="text-stone-500 text-sm mb-2">No se encontraron animales con el término "{adoptedSearchQuery}".</p>
                    <button
                      onClick={() => setAdoptedSearchQuery('')}
                      className="text-primary text-xs font-bold hover:underline"
                    >
                      Limpiar búsqueda
                    </button>
                  </div>
                )}
              </div>

              {/* Modal Footer */}
              <div className="p-4 px-6 border-t border-stone-100 dark:border-stone-800 bg-stone-50 dark:bg-stone-900/80 flex items-center justify-between text-xs text-stone-500">
                <span>Mostrando {filteredModalAdoptedAnimals.length} de {activeModalAdoptedList.length} adoptados en {adoptedModalYear}</span>
                <button
                  onClick={() => {
                    setIsAdoptedModalOpen(false);
                    setAdoptedSearchQuery('');
                  }}
                  className="px-4 py-1.5 rounded-full bg-stone-200 dark:bg-stone-800 hover:bg-stone-300 dark:hover:bg-stone-700 text-stone-700 dark:text-stone-200 font-semibold transition-colors"
                >
                  Cerrar
                </button>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Reviews Section - Weekly rotating reviews with real adoptantes */}
      <div className="bg-white dark:bg-stone-900 py-10 md:py-12 border-b border-stone-200 dark:border-stone-800 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-6">
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-stone-800 dark:text-stone-100 mb-2">
              Opiniones de Nuestras Familias
            </h2>
            
            <p className="text-sm text-stone-500 dark:text-stone-400 max-w-xl mx-auto mb-3">
              Historias reales de adopción y acogida compartidas en Google.
            </p>

            <div className="flex items-center justify-center gap-2 mb-4">
              <span className="flex text-amber-400">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} size={14} fill="currentColor" />
                ))}
              </span>
              <span className="text-stone-700 dark:text-stone-200 text-xs sm:text-sm font-bold">4.9/5 en Google Reviews</span>
            </div>

            {/* Weekly Navigation controls */}
            <div className="flex items-center justify-center gap-2 mt-2">
              <button
                onClick={() => setReviewWeekOffset(prev => prev - 1)}
                className="p-2 rounded-full bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 text-stone-600 dark:text-stone-300 transition-all shadow-xs hover:scale-105"
                title="Opiniones anteriores"
                aria-label="Ver opiniones anteriores"
              >
                <ChevronLeft size={16} />
              </button>

              <button
                onClick={() => setReviewWeekOffset(prev => prev + 1)}
                className="p-2 rounded-full bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 text-stone-600 dark:text-stone-300 transition-all shadow-xs hover:scale-105"
                title="Opiniones siguientes"
                aria-label="Ver opiniones siguientes"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          <div className="-mx-4 sm:-mx-6 lg:-mx-8">
            <div className="flex overflow-x-auto snap-x snap-mandatory pb-4 px-4 sm:px-6 lg:px-8 gap-4 sm:gap-5 scrollbar-hide">
              {weeklyReviewData.reviews.map((review) => (
                <div key={review.id} className="snap-start w-[82%] sm:w-[310px] md:w-[340px] flex-shrink-0 bg-stone-50 dark:bg-stone-800 p-5 sm:p-6 rounded-2xl border border-stone-100 dark:border-stone-700 flex flex-col transition-all shadow-xs hover:shadow-md">
                  <div className="flex justify-between items-center mb-3">
                    <Quote className="text-teal-200/70 dark:text-teal-900/60 w-6 h-6" />
                    <div className="flex text-amber-400">
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star key={i} size={13} fill="currentColor" />
                      ))}
                    </div>
                  </div>

                  <p className="text-stone-600 dark:text-stone-300 text-xs sm:text-sm italic mb-4 line-clamp-4 sm:line-clamp-5 flex-grow leading-relaxed">
                    "{review.text}"
                  </p>

                  <div className="flex items-center gap-3 pt-3 border-t border-stone-200/60 dark:border-stone-700/60">
                    <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-xs flex-shrink-0">
                      {review.author.charAt(0)}
                    </div>
                    <div className="min-w-0 flex-grow">
                      <p className="font-bold text-stone-800 dark:text-stone-100 text-xs sm:text-sm truncate">{review.author}</p>
                      {review.role && (
                        <p className="text-[11px] text-primary dark:text-teal-400 font-medium truncate">{review.role}</p>
                      )}
                      <p className="text-[10px] text-stone-400 uppercase font-semibold tracking-tight truncate">{review.date}</p>
                    </div>
                    <div className="flex-shrink-0 text-stone-400" title="Reseña verificada en Google">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-stone-200/70 dark:bg-stone-700 text-stone-600 dark:text-stone-300">Google</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center mt-6">
            <a 
              href={GOOGLE_REVIEWS_URL}
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-stone-100 hover:bg-stone-200 dark:bg-stone-800 dark:hover:bg-stone-700 text-primary dark:text-teal-300 px-4 py-2 rounded-full font-bold text-xs sm:text-sm transition-all shadow-xs hover:shadow"
            >
              <span>Ver todas las reseñas en Google</span>
              <ExternalLink size={13} />
            </a>
          </div>
        </div>
      </div>

      {/* Stats Graph Section - Ultra-compact horizontal bar chart, interactive by year */}
      <div className="pt-6 sm:pt-8 pb-10 sm:pb-12 bg-background dark:bg-stone-950 overflow-hidden">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-4">
             <h2 className="text-2xl md:text-3xl font-serif font-bold text-stone-800 dark:text-stone-100 flex items-center justify-center gap-2">
               <Activity className="text-primary" size={22} />
               <span>Rescates</span>
             </h2>
             <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400 mt-0.5 max-w-lg mx-auto">
               Evolución anual de APA Myanimalsm
             </p>
          </div>

          <div className="w-full bg-white/70 dark:bg-stone-900/50 px-3.5 py-3.5 sm:px-5 sm:py-4 rounded-2xl border border-stone-200/80 dark:border-stone-800 shadow-xs">
            <div className="flex flex-col gap-1.5">
              {RESCUE_STATS.map((stat) => {
                const isCurrentYear = stat.year === 2027;
                const hasInteractiveCards = stat.year === 2026 || stat.year === 2027;
                const widthPercent = Math.max((stat.count / maxStat) * 100, stat.count > 0 ? 4 : 0);
                return (
                  <button
                    key={stat.year}
                    onClick={() => {
                      setSelectedYearStat(stat.year);
                      setYearModalSearch('');
                      setYearModalFilter('Todos');
                    }}
                    className="w-full flex items-center gap-2.5 sm:gap-3 py-1 px-1.5 rounded-lg hover:bg-stone-100/80 dark:hover:bg-stone-800/70 group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors text-left"
                    title={`Haz clic para ver los rescates de ${stat.year}`}
                    aria-label={`Ver rescates del año ${stat.year}: ${stat.count}`}
                  >
                    <span className={`w-10 sm:w-11 flex-shrink-0 font-bold text-xs sm:text-sm tabular-nums ${
                      isCurrentYear
                        ? 'text-teal-700 dark:text-teal-400'
                        : 'text-stone-600 dark:text-stone-400 group-hover:text-primary dark:group-hover:text-teal-400'
                    }`}>
                      {stat.year}
                    </span>

                    <div className="flex-1 h-4 sm:h-5 bg-stone-100 dark:bg-stone-800/80 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-300 group-hover:brightness-110 ${
                          isCurrentYear
                            ? 'bg-gradient-to-r from-teal-700 via-teal-500 to-teal-400'
                            : 'bg-gradient-to-r from-teal-500 to-teal-300'
                        }`}
                        style={{ width: `${widthPercent}%` }}
                      />
                    </div>

                    <div className="flex items-center justify-end gap-1 w-12 sm:w-20 flex-shrink-0">
                      <span className="font-bold text-xs sm:text-sm tabular-nums text-stone-800 dark:text-stone-200 group-hover:text-primary dark:group-hover:text-teal-400">
                        {stat.count}
                      </span>
                      <span className="text-[10px] text-teal-600 dark:text-teal-400 font-semibold hidden sm:inline opacity-0 group-hover:opacity-100 transition-opacity">
                        {hasInteractiveCards ? 'fichas' : 'ver'}
                      </span>
                      <ChevronRight size={13} className="text-stone-400 group-hover:text-primary group-hover:translate-x-0.5 transition-all flex-shrink-0" />
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-center sm:justify-start mt-2.5 pt-2 border-t border-stone-100 dark:border-stone-800 text-[11px] text-stone-500 dark:text-stone-400">
              <span className="font-medium text-center sm:text-left">
                💡 Pulsa en cualquier año para ver sus datos y fichas
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Year Detail Modal */}
      {selectedYearStat !== null && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
          <div className="bg-white dark:bg-stone-900 rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden border border-stone-200 dark:border-stone-800">
            {/* Modal Header */}
            <div className="p-5 sm:p-6 border-b border-stone-100 dark:border-stone-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-teal-50 dark:bg-teal-950/60 text-teal-600 dark:text-teal-400 flex items-center justify-center">
                  <Activity size={20} />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-xl text-stone-800 dark:text-stone-100 flex items-center gap-2">
                    <span>Rescates • {selectedYearStat}</span>
                    {selectedYearStat === 2027 && (
                      <span className="text-xs font-sans font-bold px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                        Año en curso
                      </span>
                    )}
                  </h3>
                  <p className="text-xs text-stone-500 dark:text-stone-400">
                    {selectedYearStat === 2027
                      ? `${currentAssociationAnimals.length} animales actualmente en la asociación`
                      : selectedYearStat === 2026
                        ? `${adopted2026Animals.length} adopciones con final feliz en 2026 (44 animales registrados)`
                        : `${RESCUE_STATS.find(s => s.year === selectedYearStat)?.count} animales rescatados y reubicados en ${selectedYearStat}`}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setSelectedYearStat(null)}
                className="p-2 rounded-full hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-500 hover:text-stone-800 dark:hover:text-stone-200 transition-colors"
                aria-label="Cerrar modal de año"
              >
                <X size={20} />
              </button>
            </div>

            {/* Quick Year Selector Bar */}
            <div className="px-5 py-2.5 bg-stone-100/70 dark:bg-stone-950/60 border-b border-stone-200/70 dark:border-stone-800 flex items-center gap-1.5 overflow-x-auto scrollbar-hide">
              <span className="text-[11px] font-bold text-stone-400 uppercase tracking-wider mr-1 flex items-center gap-1">
                <Calendar size={12} /> Años:
              </span>
              {RESCUE_STATS.map((stat) => (
                <button
                  key={stat.year}
                  onClick={() => {
                    setSelectedYearStat(stat.year);
                    setYearModalSearch('');
                    setYearModalFilter('Todos');
                  }}
                  className={`px-3 py-1 rounded-full text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1 ${
                    selectedYearStat === stat.year
                      ? 'bg-primary text-white shadow-xs'
                      : 'bg-white dark:bg-stone-800 text-stone-600 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-700 border border-stone-200 dark:border-stone-700'
                  }`}
                >
                  <span>{stat.year}</span>
                  {stat.year === 2027 && (
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                  )}
                </button>
              ))}
            </div>

            {/* Modal Body */}
            {selectedYearStat === 2026 || selectedYearStat === 2027 ? (
              <>
                {/* Search & Species filter toolbar */}
                <div className="p-4 sm:px-6 bg-stone-50 dark:bg-stone-900/50 border-b border-stone-100 dark:border-stone-800 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
                  {/* Search input */}
                  <div className="relative flex-grow max-w-md">
                    <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
                    <input
                      type="text"
                      placeholder="Buscar por nombre o raza..."
                      value={yearModalSearch}
                      onChange={(e) => setYearModalSearch(e.target.value)}
                      className="w-full pl-9 pr-8 py-2 text-xs sm:text-sm bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-full text-stone-800 dark:text-stone-100 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    {yearModalSearch && (
                      <button
                        onClick={() => setYearModalSearch('')}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600"
                      >
                        <X size={14} />
                      </button>
                    )}
                  </div>

                  {/* Species filter pills */}
                  <div className="inline-flex p-1 bg-stone-200/60 dark:bg-stone-800 rounded-full text-xs self-start sm:self-auto">
                    <button
                      onClick={() => setYearModalFilter('Todos')}
                      className={`px-3 py-1 rounded-full font-semibold transition-all ${
                        yearModalFilter === 'Todos'
                          ? 'bg-white dark:bg-stone-700 text-primary dark:text-stone-100 shadow-xs'
                          : 'text-stone-600 dark:text-stone-400'
                      }`}
                    >
                      Todos ({selectedYearStat === 2027 ? currentAssociationAnimals.length : adopted2026Animals.length})
                    </button>
                    <button
                      onClick={() => setYearModalFilter('Perro')}
                      className={`px-3 py-1 rounded-full font-semibold transition-all ${
                        yearModalFilter === 'Perro'
                          ? 'bg-white dark:bg-stone-700 text-primary dark:text-stone-100 shadow-xs'
                          : 'text-stone-600 dark:text-stone-400'
                      }`}
                    >
                      🐕 Perros
                    </button>
                    <button
                      onClick={() => setYearModalFilter('Gato')}
                      className={`px-3 py-1 rounded-full font-semibold transition-all ${
                        yearModalFilter === 'Gato'
                          ? 'bg-white dark:bg-stone-700 text-primary dark:text-stone-100 shadow-xs'
                          : 'text-stone-600 dark:text-stone-400'
                      }`}
                    >
                      🐈 Gatos
                    </button>
                  </div>
                </div>

                {/* Interactive Animals Grid (2026 Adopted / 2027 Current) */}
                <div className="p-4 sm:p-6 overflow-y-auto max-h-[55vh] scrollbar-thin">
                  {filteredYearAnimals.length > 0 ? (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                      {filteredYearAnimals.map((animal) => (
                        <Link
                          key={animal.id}
                          to={`/animal/${animal.id}`}
                          onClick={() => setSelectedYearStat(null)}
                          className="group bg-stone-50 dark:bg-stone-800/80 rounded-2xl overflow-hidden border border-stone-200/70 dark:border-stone-700/70 hover:shadow-lg transition-all duration-300 flex flex-col"
                        >
                          <div className="relative h-36 sm:h-44 overflow-hidden">
                            <img
                              src={animal.imageUrl}
                              alt={animal.name}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                              loading="lazy"
                            />
                            <div className="absolute top-2 left-2">
                              {selectedYearStat === 2026 ? (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-emerald-600/90 text-white text-[9px] font-bold rounded-full shadow-xs backdrop-blur-xs">
                                  <Heart size={8} className="fill-white" /> {animal.gender === 'Hembra' ? 'Adoptada' : 'Adoptado'}
                                </span>
                              ) : (
                                <span className={`inline-flex items-center gap-1 px-2 py-0.5 text-white text-[9px] font-bold rounded-full shadow-xs backdrop-blur-xs ${
                                  animal.status === 'Crítico'
                                    ? 'bg-red-600/90'
                                    : animal.status === 'Busca acogida urgente'
                                      ? 'bg-rose-600/90'
                                      : animal.status === 'Reservado' || animal.status === 'Reservada'
                                        ? 'bg-amber-500/90'
                                        : 'bg-teal-600/90'
                                }`}>
                                  {formatAnimalStatus(animal.status, animal.gender)}
                                </span>
                              )}
                            </div>
                            <div className="absolute top-2 right-2">
                              <span className="px-1.5 py-0.5 bg-black/40 text-white text-[10px] rounded-full backdrop-blur-xs">
                                {animal.species === 'Perro' ? '🐕' : '🐈'}
                              </span>
                            </div>
                          </div>
                          <div className="p-3 flex flex-col flex-grow">
                            <h4 className="font-bold text-stone-800 dark:text-stone-100 text-sm group-hover:text-primary transition-colors truncate">
                              {animal.name}
                            </h4>
                            <p className="text-[11px] text-stone-500 dark:text-stone-400 truncate mb-2">
                              {animal.breed || animal.species}
                            </p>
                            <span className="mt-auto text-[10px] text-primary dark:text-teal-400 font-semibold group-hover:underline">
                              Ver ficha completa →
                            </span>
                          </div>
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <p className="text-stone-500 text-sm mb-2">No se encontraron animales con el término "{yearModalSearch}".</p>
                      <button
                        onClick={() => setYearModalSearch('')}
                        className="text-primary text-xs font-bold hover:underline"
                      >
                        Limpiar búsqueda
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              /* Historical Year View (< 2026) */
              <div className="p-6 sm:p-10 flex flex-col items-center text-center max-w-2xl mx-auto my-auto">
                <div className="w-16 h-16 rounded-full bg-stone-100 dark:bg-stone-800 text-teal-600 dark:text-teal-400 flex items-center justify-center mb-4 border border-stone-200 dark:border-stone-700">
                  <History size={32} />
                </div>
                
                <span className="text-xs font-bold uppercase tracking-widest text-primary dark:text-teal-400 mb-1">
                  Archivo Histórico
                </span>
                
                <h4 className="font-serif font-bold text-2xl sm:text-3xl text-stone-800 dark:text-stone-100 mb-2">
                  Año {selectedYearStat}
                </h4>

                <div className="inline-flex items-baseline gap-2 bg-teal-50 dark:bg-teal-950/50 border border-teal-200 dark:border-teal-900/60 px-5 py-2.5 rounded-2xl my-3">
                  <span className="text-3xl font-serif font-bold text-primary dark:text-teal-300">
                    {RESCUE_STATS.find(s => s.year === selectedYearStat)?.count}
                  </span>
                  <span className="text-xs font-semibold text-stone-600 dark:text-stone-300">
                    animales rescatados y adoptados
                  </span>
                </div>

                <p className="text-sm text-stone-600 dark:text-stone-300 leading-relaxed mt-2 max-w-lg">
                  Durante el ejercicio {selectedYearStat}, APA Myanimalsm gestionó con éxito el rescate y la adopción definitiva de estos animales. Al tratarse de un año anterior a la digitalización interactiva de nuestra plataforma web, los expedientes individuales se conservan en el registro histórico físico de la protectora.
                </p>

                <div className="bg-amber-50 dark:bg-amber-950/40 border border-amber-200/80 dark:border-amber-900/60 rounded-2xl p-4 my-5 text-xs text-amber-800 dark:text-amber-200 max-w-lg text-left flex items-start gap-3">
                  <Sparkles size={18} className="text-amber-500 fill-amber-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold">Fichas individuales interactivas</p>
                    <p className="text-amber-700/90 dark:text-amber-300/90 mt-0.5">
                      Actualmente puedes consultar las fichas completas, nombres y fotografías de los animales de <strong>2026</strong> y <strong>2027</strong>.
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setSelectedYearStat(2027);
                    setYearModalSearch('');
                    setYearModalFilter('Todos');
                  }}
                  className="bg-primary hover:bg-primary/90 text-white font-bold text-sm px-6 py-3 rounded-full shadow-md transition-all hover:scale-105 flex items-center gap-2"
                >
                  <span>Ver animales actuales en 2027 ({currentAssociationAnimals.length} fichas)</span>
                  <span>→</span>
                </button>
              </div>
            )}

            {/* Modal Footer */}
            <div className="p-4 px-6 border-t border-stone-100 dark:border-stone-800 bg-stone-50 dark:bg-stone-900/80 flex items-center justify-between text-xs text-stone-500">
              <span>
                {selectedYearStat === 2027
                  ? `Mostrando ${filteredYearAnimals.length} de ${currentAssociationAnimals.length} animales en la asociación en 2027`
                  : selectedYearStat === 2026
                    ? `Mostrando ${filteredYearAnimals.length} de ${adopted2026Animals.length} adopciones de 2026`
                    : `Registro oficial histórico consolidado • APA Myanimalsm`}
              </span>
              <button
                onClick={() => setSelectedYearStat(null)}
                className="px-4 py-1.5 rounded-full bg-stone-200 dark:bg-stone-800 hover:bg-stone-300 dark:hover:bg-stone-700 text-stone-700 dark:text-stone-200 font-semibold transition-colors"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}

      <a
        href="https://ig.me/m/apa.myanimalsm"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-4 right-4 z-50 bg-teal-600 text-white p-3.5 rounded-full shadow-2xl hover:scale-110 transition-transform active:scale-95 flex items-center justify-center"
        aria-label="Chat en Instagram"
      >
        <Instagram size={24} />
      </a>

      {/* Admin Modal */}
      <AnimalFormModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveAnimal}
        initialData={editingAnimal}
      />
    </div>
  );
};