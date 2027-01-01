import React, { useMemo, useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAnimals } from '../context/AnimalContext';
import { formatAnimalStatus } from '../constants';
import {
  Heart, Home, Calendar, Info, ArrowLeft, Check, X, Clock, Stethoscope,
  Bookmark, Share2, Instagram, MessageCircle, ZoomIn, ChevronLeft, ChevronRight
} from 'lucide-react';

export const AnimalDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { animals } = useAnimals();
  const [copiedShare, setCopiedShare] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const animal = useMemo(() => animals.find(a => a.id === id), [id, animals]);
  const partnerAnimal = useMemo(() => {
    if (!animal?.bondedWithId) return undefined;
    return animals.find(a => a.id === animal.bondedWithId);
  }, [animal, animals]);

  const allPhotos = useMemo(() => {
    if (!animal) return [];
    const list: { url: string; caption?: string }[] = [
      { url: animal.imageUrl, caption: `${animal.name} • ${animal.breed}` },
    ];
    if (animal.galleryImages && animal.galleryImages.length > 0) {
      animal.galleryImages.forEach((img) => {
        list.push({ url: img.url, caption: img.caption || animal.name });
      });
    }
    return list;
  }, [animal]);

  // Update browser tab title for the animal profile
  useEffect(() => {
    if (!animal) return;
    const prevTitle = document.title;
    document.title = `${animal.name} | APA Myanimalsm`;
    return () => {
      document.title = prevTitle;
    };
  }, [animal]);

  // Keyboard navigation for lightbox
  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight' && allPhotos.length > 1) {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % allPhotos.length));
      } else if (e.key === 'ArrowLeft' && allPhotos.length > 1) {
        setLightboxIndex((prev) => (prev === null ? null : (prev - 1 + allPhotos.length) % allPhotos.length));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, allPhotos.length]);

  if (!animal) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-6">
        <h2 className="text-2xl font-bold text-stone-600 dark:text-stone-300 mb-4">Animal no encontrado</h2>
        <Link to="/" className="bg-primary text-white px-6 py-2 rounded-full font-bold">Volver al inicio</Link>
      </div>
    );
  }

  const displayName = partnerAnimal && animal.isJointAdoption
    ? `${animal.name} y ${partnerAnimal.name}`
    : animal.name;

  const contactIntent = animal.status === 'Busca acogida urgente'
    ? `acoger o adoptar a ${displayName}`
    : `adoptar a ${displayName}`;

  const prefilledMessage = `¡Hola! He visto la ficha de ${displayName} en la web de APA Myanimalsm y me gustaría informarme para ${contactIntent}.`;
  const whatsappUrl = `https://wa.me/34644116063?text=${encodeURIComponent(prefilledMessage)}`;
  const instagramUrl = `https://ig.me/m/apa.myanimalsm?text=${encodeURIComponent(prefilledMessage)}`;

  const handleShare = async () => {
    const shareUrl = window.location.href;
    const shareTitle = `${displayName} — APA Myanimalsm`;
    const shareText = `Conoce a ${displayName} en APA Myanimalsm (${formatAnimalStatus(animal.status, animal.gender)}):`;

    if (navigator.share) {
      try {
        await navigator.share({ title: shareTitle, text: shareText, url: shareUrl });
        return;
      } catch {
        // User cancelled or share failed; fall through to clipboard copy only if not AbortError
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2500);
    } catch {
      // Fallback for older browsers
      const input = document.createElement('input');
      input.value = shareUrl;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2500);
    }
  };

  const renderStatusBadge = (status?: string) => {
    if (!status) return <span className="text-stone-400">-</span>;

    const styles: Record<string, string> = {
      'Sí': 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 border-green-100 dark:border-green-900/30',
      'Negativo': 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 border-green-100 dark:border-green-900/30',
      'No': 'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 border-red-100 dark:border-red-900/30',
      'Pte': 'bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-400 border-amber-100 dark:border-amber-900/30',
      'Positivo (FELV)': 'bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-400 border-amber-100 dark:border-amber-900/30',
      'Positivo (FIV)': 'bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-400 border-amber-100 dark:border-amber-900/30',
    };

    return (
      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] md:text-xs font-bold border ${styles[status] || styles['Pte']}`}>
        {status}
      </span>
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-12">
      <div className="flex items-center justify-between gap-4 mb-6 md:mb-8">
        <Link to="/" className="inline-flex items-center text-stone-500 hover:text-primary dark:text-stone-400 transition-colors font-bold text-sm">
          <ArrowLeft size={18} className="mr-2" />
          Volver
        </Link>

        <button
          onClick={handleShare}
          className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs sm:text-sm font-bold border transition-all shadow-xs ${
            copiedShare
              ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800'
              : 'bg-white dark:bg-stone-900 text-stone-700 dark:text-stone-200 border-stone-200 dark:border-stone-700 hover:border-primary hover:text-primary'
          }`}
          aria-label={`Compartir ficha de ${animal.name}`}
        >
          {copiedShare ? (
            <>
              <Check size={15} />
              <span>¡Enlace copiado!</span>
            </>
          ) : (
            <>
              <Share2 size={15} />
              <span>Compartir ficha</span>
            </>
          )}
        </button>
      </div>

      <div className="bg-white dark:bg-stone-900 rounded-3xl shadow-xl overflow-hidden border border-stone-100 dark:border-stone-800">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* Image Side - Clickable to open Lightbox */}
          <button
            type="button"
            onClick={() => setLightboxIndex(0)}
            className="aspect-square lg:aspect-auto lg:h-[700px] relative overflow-hidden group cursor-zoom-in text-left w-full block"
            aria-label={`Ampliar foto de ${animal.name}`}
          >
            <img 
              src={animal.imageUrl} 
              alt={animal.name} 
              className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
              style={{
                objectPosition: animal.imagePosition || 'center',
                transform: animal.imageScale ? `scale(${animal.imageScale})` : undefined,
                transformOrigin: animal.imagePosition || 'center',
              }}
            />
            <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-stone-800 shadow-md">
              {formatAnimalStatus(animal.status, animal.gender)}
            </div>
            <div className="absolute top-4 right-4 bg-black/50 group-hover:bg-black/70 backdrop-blur-sm text-white p-2 rounded-full transition-colors shadow-md">
              <ZoomIn size={18} />
            </div>
          </button>

          {/* Content Side */}
          <div className="p-5 sm:p-6 md:p-12 flex flex-col">
            <div className="mb-6">
              <h1 className="text-3xl md:text-5xl font-serif font-bold text-stone-800 dark:text-stone-100 mb-2">{animal.name}</h1>
              <p className="text-base md:text-lg text-stone-500 dark:text-stone-400">{animal.breed}</p>
            </div>

            {/* Joint Adoption Notice Banner */}
            {partnerAnimal && animal.isJointAdoption && (
              <div className="mb-8 p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-rose-50 via-pink-50 to-amber-50 dark:from-stone-850 dark:via-stone-800 dark:to-stone-850 border-2 border-rose-200 dark:border-rose-900/60 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
                  {(animal.status === 'Adoptado' || animal.status === 'Adoptada') ? (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 sm:py-1 rounded-full bg-emerald-600 text-white font-bold text-[11px] sm:text-xs shadow-xs leading-tight">
                      <Heart size={13} className="fill-white flex-shrink-0" />
                      <span>¡ADOPCIÓN CONJUNTA CONSEGUIDA! 🎉</span>
                    </span>
                  ) : (animal.status === 'Reservado' || animal.status === 'Reservada') ? (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 sm:py-1 rounded-full bg-amber-500 text-white font-bold text-[11px] sm:text-xs shadow-xs leading-tight">
                      <Bookmark size={13} className="fill-white flex-shrink-0" />
                      <span>{animal.gender === 'Hembra' && partnerAnimal.gender === 'Hembra' ? '¡RESERVADAS JUNTAS!' : '¡RESERVADOS JUNTOS!'}</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 sm:py-1 rounded-full bg-rose-500 text-white font-bold text-[11px] sm:text-xs shadow-xs leading-tight">
                      <Heart size={13} className="fill-white animate-pulse flex-shrink-0" />
                      <span>ADOPCIÓN CONJUNTA OBLIGATORIA</span>
                    </span>
                  )}
                  <span className="text-xs font-bold text-rose-700 dark:text-rose-300 whitespace-nowrap">
                    {(animal.status === 'Adoptado' || animal.status === 'Adoptada')
                      ? (animal.gender === 'Hembra' && partnerAnimal.gender === 'Hembra' ? 'Juntas en su hogar ❤️' : 'Juntos en su hogar ❤️')
                      : (animal.status === 'Reservado' || animal.status === 'Reservada')
                        ? (animal.gender === 'Hembra' && partnerAnimal.gender === 'Hembra' ? 'Reservadas juntas 💛' : 'Reservados juntos 💛')
                        : 'Inseparables 🐾'}
                  </span>
                </div>
                
                <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-3.5 bg-white/90 dark:bg-stone-800/90 p-3.5 rounded-xl border border-rose-200/70 dark:border-rose-900/40">
                  <div className="flex items-center gap-3 min-w-0 flex-grow">
                    <img 
                      src={partnerAnimal.imageUrl} 
                      alt={partnerAnimal.name} 
                      className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover border-2 border-rose-200 dark:border-rose-800 shadow-xs flex-shrink-0"
                      style={{
                        objectPosition: partnerAnimal.imagePosition || 'center',
                      }}
                    />
                    <div className="min-w-0 flex-grow">
                      <p className="text-xs text-stone-500 dark:text-stone-400 font-semibold leading-snug">
                        {(animal.status === 'Adoptado' || animal.status === 'Adoptada')
                          ? `${animal.gender === 'Macho' ? 'Adoptado' : 'Adoptada'} conjuntamente con ${partnerAnimal.gender === 'Macho' ? 'su compañero' : partnerAnimal.gender === 'Hembra' ? 'su compañera' : 'su compañero/a'} de vida:`
                          : (animal.status === 'Reservado' || animal.status === 'Reservada')
                            ? `${animal.gender === 'Macho' ? 'Reservado' : 'Reservada'} conjuntamente con ${partnerAnimal.gender === 'Macho' ? 'su compañero' : partnerAnimal.gender === 'Hembra' ? 'su compañera' : 'su compañero/a'}:`
                            : `Solo se entrega en adopción junto a ${partnerAnimal.gender === 'Macho' ? 'su compañero' : partnerAnimal.gender === 'Hembra' ? 'su compañera' : 'su compañero/a'}:`}
                      </p>
                      <h4 className="text-base sm:text-lg font-bold text-stone-800 dark:text-stone-100 mt-0.5 break-words">
                        {partnerAnimal.name} ({partnerAnimal.age})
                      </h4>
                      <p className="text-xs text-rose-700 dark:text-rose-300 mt-0.5 leading-snug">
                        {partnerAnimal.breed} • Estado: {formatAnimalStatus(partnerAnimal.status, partnerAnimal.gender)}
                      </p>
                    </div>
                  </div>
                  <Link 
                    to={`/animal/${partnerAnimal.id}`}
                    className="w-full sm:w-auto text-center flex-shrink-0 bg-stone-900 hover:bg-stone-800 dark:bg-stone-100 dark:hover:bg-white text-white dark:text-stone-900 px-4 py-2.5 sm:py-2 rounded-xl text-xs font-bold transition-all shadow-xs"
                  >
                    Ver a {partnerAnimal.name}
                  </Link>
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 gap-3 md:gap-4 mb-8">
              <div className="flex items-center p-3 md:p-4 bg-stone-50 dark:bg-stone-800 rounded-2xl">
                <Calendar className="text-primary mr-3" size={20} />
                <div className="min-w-0">
                  <p className="text-[10px] text-stone-400 uppercase font-bold truncate">Edad</p>
                  <p className="font-bold text-sm md:text-base text-stone-700 dark:text-stone-200 truncate">{animal.age}</p>
                </div>
              </div>
              <div className="flex items-center p-3 md:p-4 bg-stone-50 dark:bg-stone-800 rounded-2xl">
                <Info className="text-primary mr-3" size={20} />
                <div className="min-w-0">
                  <p className="text-[10px] text-stone-400 uppercase font-bold truncate">Sexo</p>
                  <p className="font-bold text-sm md:text-base text-stone-700 dark:text-stone-200 truncate">{animal.gender}</p>
                </div>
              </div>
            </div>

            {/* Medical Status Section - Compact Mobile */}
            {animal.medicalStatus && (
              <div className="mb-8 bg-teal-50/50 dark:bg-teal-900/10 rounded-2xl p-4 md:p-6 border border-teal-100/50 dark:border-teal-900/30">
                 <h3 className="flex items-center font-serif font-bold text-teal-800 dark:text-teal-200 mb-4 text-xl md:text-2xl">
                   <Stethoscope size={18} className="mr-2" />
                   Veterinario
                 </h3>
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
                    <div className="flex justify-between items-center text-xs md:text-sm">
                      <span className="text-stone-500 dark:text-stone-400">Desparasitación</span>
                      {renderStatusBadge(animal.medicalStatus.deworming)}
                    </div>
                    {animal.species === 'Gato' && (
                        <div className="flex justify-between items-center text-xs md:text-sm">
                          <span className="text-stone-500 dark:text-stone-400">Test FELV/FIV</span>
                          {renderStatusBadge(animal.medicalStatus.felvFiv)}
                        </div>
                    )}
                    <div className="flex justify-between items-center text-xs md:text-sm">
                      <span className="text-stone-500 dark:text-stone-400">Vacunación</span>
                      {renderStatusBadge(animal.medicalStatus.vaccination)}
                    </div>
                    <div className="flex justify-between items-center text-xs md:text-sm">
                      <span className="text-stone-500 dark:text-stone-400">Microchip</span>
                      {renderStatusBadge(animal.medicalStatus.microchip)}
                    </div>
                    <div className="flex justify-between items-center text-xs md:text-sm">
                      <span className="text-stone-500 dark:text-stone-400">Esterilizado</span>
                      {renderStatusBadge(animal.medicalStatus.sterilization)}
                    </div>
                 </div>
              </div>
            )}

            <div className="mb-8">
              <h3 className="text-xl md:text-2xl font-bold font-serif mb-3 text-stone-800 dark:text-stone-100">Mi Historia</h3>
              <p className="text-stone-600 dark:text-stone-300 text-base leading-relaxed whitespace-pre-line">
                {animal.story}
              </p>

              {animal.galleryImages && animal.galleryImages.length > 0 && (
                <div className="mt-6 space-y-4">
                  {animal.galleryImages.map((img, idx) => (
                    <figure
                      key={idx}
                      className="rounded-2xl overflow-hidden border border-stone-200/80 dark:border-stone-700 bg-stone-50 dark:bg-stone-800/60 shadow-sm group relative"
                    >
                      <button
                        type="button"
                        onClick={() => setLightboxIndex(idx + 1)}
                        className="w-full block cursor-zoom-in relative"
                        aria-label={`Ampliar foto ${idx + 2} de ${animal.name}`}
                      >
                        <img
                          src={img.url}
                          alt={img.caption || `${animal.name} foto ${idx + 1}`}
                          loading="lazy"
                          className="w-full h-auto max-h-[540px] object-contain mx-auto group-hover:scale-[1.01] transition-transform duration-300"
                        />
                        <span className="absolute top-3 right-3 bg-black/50 group-hover:bg-black/70 text-white p-1.5 rounded-full transition-colors">
                          <ZoomIn size={16} />
                        </span>
                      </button>
                      {img.caption && (
                        <figcaption className="px-4 py-2.5 text-center text-xs sm:text-sm font-semibold text-stone-600 dark:text-stone-300 border-t border-stone-200/60 dark:border-stone-700/60">
                          {img.caption}
                        </figcaption>
                      )}
                    </figure>
                  ))}
                </div>
              )}
            </div>

            {animal.updates && animal.updates.length > 0 && (
              <div className="mb-8">
                <h3 className="text-xl md:text-2xl font-bold font-serif mb-4 text-stone-800 dark:text-stone-100 flex items-center gap-2">
                  <Clock size={24} className="text-primary" />
                  Actualizaciones
                </h3>
                <div className="space-y-6">
                  {animal.updates.map((update, index) => (
                    <div key={index} className="bg-stone-50 dark:bg-stone-800/50 rounded-2xl p-6 border border-stone-100 dark:border-stone-800">
                      <div className="flex items-center gap-2 mb-3">
                        <Calendar size={16} className="text-stone-400" />
                        <span className="text-sm font-bold text-stone-500 uppercase tracking-wider">{update.date}</span>
                      </div>
                      <p className="text-stone-600 dark:text-stone-300 text-base leading-relaxed whitespace-pre-line">
                        {update.content}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {animal.status === 'Adoptado' || animal.status === 'Adoptada' ? (
               <div className="mt-auto p-6 bg-stone-50 dark:bg-stone-800/50 rounded-2xl border border-stone-100 dark:border-stone-800 text-center">
                  <p className="text-lg font-serif font-bold text-primary flex items-center justify-center gap-2">
                     <Heart className="fill-primary" size={20} />
                     ¡Final Feliz!
                  </p>
                  <p className="text-stone-500 dark:text-stone-400 text-sm mt-1">
                     {animal.name} ya tiene una familia definitiva{partnerAnimal && animal.isJointAdoption ? ` junto a ${partnerAnimal.name} en adopción conjunta` : ''}.
                  </p>
               </div>
            ) : animal.status === 'Reservado' || animal.status === 'Reservada' ? (
               <div className="mt-auto flex flex-col gap-3">
                 <div className="p-6 bg-amber-50 dark:bg-amber-900/20 rounded-2xl border border-amber-200 dark:border-amber-800/40 text-center">
                    <p className="text-lg font-serif font-bold text-amber-700 dark:text-amber-300 flex items-center justify-center gap-2">
                       <Bookmark className="fill-amber-500 text-amber-500" size={20} />
                       ¡{formatAnimalStatus(animal.status, animal.gender)}!
                    </p>
                    <p className="text-stone-600 dark:text-stone-400 text-sm mt-1">
                       {animal.name} está {animal.gender === 'Macho' ? 'reservado' : 'reservada'}{partnerAnimal && animal.isJointAdoption ? ` junto a ${partnerAnimal.name} en adopción conjunta` : ''} y en proceso de adopción con su futura familia.
                    </p>
                 </div>
                 <Link 
                   to="/donar"
                   className="w-full bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 text-stone-700 dark:text-stone-200 text-center py-4 rounded-2xl font-bold text-base md:text-lg transition-all active:scale-95 flex items-center justify-center gap-2"
                 >
                   <Heart size={20} className="text-accent" />
                   Apadrinar o Colaborar
                 </Link>
               </div>
            ) : animal.status === 'Crítico' || animal.status === 'En recuperación' ? (
               <div className="mt-auto flex flex-col gap-3">
                 <div className="p-6 bg-rose-50/70 dark:bg-rose-950/20 rounded-2xl border border-rose-200/80 dark:border-rose-900/40 text-center">
                    <p className="text-lg font-serif font-bold text-rose-700 dark:text-rose-300 flex items-center justify-center gap-2">
                       <Stethoscope size={20} />
                       {animal.status}
                    </p>
                    <p className="text-stone-600 dark:text-stone-400 text-sm mt-1">
                       Por ahora se encuentra en recuperación y en estado crítico, publicaremos próximamente sus novedades.
                    </p>
                 </div>
                 <Link 
                   to="/donar"
                   className="w-full bg-primary hover:bg-teal-600 text-white text-center py-4 rounded-2xl font-bold text-base md:text-lg transition-all shadow-md active:scale-95 flex items-center justify-center gap-2"
                 >
                   <Heart size={20} className="fill-white" />
                   Ayudar con sus gastos veterinarios
                 </Link>
               </div>
            ) : (
              <div className="mt-auto flex flex-col gap-3">
                {/* Direct prefilled contact buttons */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href={instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full text-white text-center py-3.5 px-4 rounded-2xl font-bold text-sm md:text-base transition-all shadow-lg active:scale-95 flex items-center justify-center gap-2 ${
                      partnerAnimal && animal.isJointAdoption
                        ? 'bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 shadow-rose-500/25'
                        : 'bg-primary hover:bg-teal-600'
                    }`}
                  >
                    <Instagram size={18} className="flex-shrink-0" />
                    <span className="truncate">Preguntar por {displayName}</span>
                  </a>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white text-center py-3.5 px-4 rounded-2xl font-bold text-sm md:text-base transition-all shadow-md active:scale-95 flex items-center justify-center gap-2"
                  >
                    <MessageCircle size={18} className="flex-shrink-0" />
                    <span>WhatsApp directo</span>
                  </a>
                </div>

                {/* Secondary process & sponsor links */}
                <div className="grid grid-cols-2 gap-3">
                  <Link 
                    to="/adopta" 
                    className="w-full bg-stone-100 hover:bg-stone-200 dark:bg-stone-800 dark:hover:bg-stone-700 text-stone-700 dark:text-stone-200 text-center py-3 px-3 rounded-2xl font-bold text-xs sm:text-sm transition-all active:scale-95 flex items-center justify-center gap-1.5"
                  >
                    <Home size={16} className="text-primary flex-shrink-0" />
                    <span>Cómo adoptar</span>
                  </Link>
                  <Link 
                    to="/donar"
                    className="w-full bg-stone-100 hover:bg-stone-200 dark:bg-stone-800 dark:hover:bg-stone-700 text-stone-700 dark:text-stone-200 text-center py-3 px-3 rounded-2xl font-bold text-xs sm:text-sm transition-all active:scale-95 flex items-center justify-center gap-1.5"
                  >
                    <Heart size={16} className="text-accent flex-shrink-0" />
                    <span>Apadrinar</span>
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Full-Screen Photo Lightbox */}
      {lightboxIndex !== null && allPhotos[lightboxIndex] && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`Galería de fotos de ${animal.name}`}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            aria-label="Cerrar visor"
          >
            <X size={24} />
          </button>

          {allPhotos.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((lightboxIndex - 1 + allPhotos.length) % allPhotos.length);
                }}
                className="absolute left-3 sm:left-6 z-10 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                aria-label="Foto anterior"
              >
                <ChevronLeft size={28} />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((lightboxIndex + 1) % allPhotos.length);
                }}
                className="absolute right-3 sm:right-6 z-10 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                aria-label="Foto siguiente"
              >
                <ChevronRight size={28} />
              </button>
            </>
          )}

          <div
            className="flex flex-col items-center max-w-[92vw] max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={allPhotos[lightboxIndex].url}
              alt={allPhotos[lightboxIndex].caption || animal.name}
              className="max-h-[80vh] max-w-[90vw] object-contain rounded-xl shadow-2xl"
            />
            <div className="mt-3 flex items-center gap-3 text-white/90 text-xs sm:text-sm font-medium text-center">
              {allPhotos[lightboxIndex].caption && <span>{allPhotos[lightboxIndex].caption}</span>}
              {allPhotos.length > 1 && (
                <span className="px-2 py-0.5 rounded-full bg-white/15 text-xs font-bold">
                  {lightboxIndex + 1} / {allPhotos.length}
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
