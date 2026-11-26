import { motion } from 'motion/react';
import { Camera, RotateCcw } from 'lucide-react';
import { ChangeEvent, useRef, useState } from 'react';
import { ASSETS, CHILDREN_TRIBUTES } from '../data/tributeData';
import { FloralDivider } from './BotanicalMotifs';

export function FamilyGallerySection() {
  const [mumPhoto, setMumPhoto] = useState<string>(ASSETS.mumPortrait);
  const [mumPhotoError, setMumPhotoError] = useState(false);
  const [childPhotos, setChildPhotos] = useState<Record<string, string>>({});
  const [childErrors, setChildErrors] = useState<Record<string, boolean>>({});
  const mumInputRef = useRef<HTMLInputElement | null>(null);

  const handleMumUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setMumPhoto(reader.result);
        setMumPhotoError(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleChildUpload = (childId: string, event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setChildPhotos((prev) => ({ ...prev, [childId]: reader.result as string }));
        setChildErrors((prev) => ({ ...prev, [childId]: false }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleResetPhotos = () => {
    setMumPhoto(ASSETS.mumPortrait);
    setMumPhotoError(false);
    setChildPhotos({});
    setChildErrors({});
  };

  const hasCustomPhotos =
    mumPhoto !== ASSETS.mumPortrait || Object.keys(childPhotos).length > 0;

  return (
    <section id="our-family" className="bg-[#FFFDF9] py-16 sm:py-24">
      {/* Shared SVG heart clipPath definition for the six children's heart frames */}
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <clipPath id="heart-photo-clip" clipPathUnits="objectBoundingBox">
            <path d="M0.5,0.92 C0.47,0.90 0.06,0.62 0.06,0.34 C0.06,0.17 0.19,0.06 0.34,0.06 C0.42,0.06 0.47,0.10 0.5,0.16 C0.53,0.10 0.58,0.06 0.66,0.06 C0.81,0.06 0.94,0.17 0.94,0.34 C0.94,0.62 0.53,0.90 0.5,0.92 Z" />
          </clipPath>
        </defs>
      </svg>

      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium tracking-[0.18em] text-[#9B743B] uppercase">
            One Mother · Six Blessings
          </p>
          <h2 className="font-script mt-2 text-4xl text-[#8C4250] sm:text-5xl [text-wrap:balance]">
            Our Family, Our Love
          </h2>
          <FloralDivider />
          <p className="mt-2 text-sm text-[#654A4E] sm:text-base">
            Our radiant Mum at the center of our lives, surrounded by six hearts for her six
            children. Tap any frame to add a child’s photo too.
          </p>
        </div>

        {/* Centerpiece larger portrait space for Mum featuring her real photo */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-12 max-w-sm"
        >
          <div className="relative rounded-3xl border-2 border-[#D8B884] bg-gradient-to-b from-[#FDF6F0] to-[#FBEAE8]/55 p-4 shadow-md">
            {/* Delicate rose accent corners */}
            <svg
              aria-hidden="true"
              viewBox="0 0 60 60"
              className="pointer-events-none absolute -top-3 -left-3 h-10 w-10 text-[#B76E79]"
            >
              <circle cx="24" cy="24" r="10" fill="#F5C9C6" stroke="#C9A46C" strokeWidth="1.2" />
              <circle cx="24" cy="24" r="5" fill="#D78E97" />
              <path d="M14 28 C8 22, 10 14, 16 14" fill="none" stroke="#8FA68E" strokeWidth="1.5" />
            </svg>
            <svg
              aria-hidden="true"
              viewBox="0 0 60 60"
              className="pointer-events-none absolute -right-3 -bottom-3 h-10 w-10 rotate-180 text-[#B76E79]"
            >
              <circle cx="24" cy="24" r="10" fill="#F5C9C6" stroke="#C9A46C" strokeWidth="1.2" />
              <circle cx="24" cy="24" r="5" fill="#D78E97" />
              <path d="M14 28 C8 22, 10 14, 16 14" fill="none" stroke="#8FA68E" strokeWidth="1.5" />
            </svg>

            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-[#E6D4C3] bg-[#FBEAE8]">
              {!mumPhotoError ? (
                <img
                  src={mumPhoto}
                  alt="Sepiso Mubita portrait frame"
                  referrerPolicy="no-referrer"
                  onError={() => setMumPhotoError(true)}
                  className="h-full w-full object-cover object-[50%_14%]"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#FBEAE8] to-[#F3D3D0] p-6 text-center">
                  <p className="font-script text-4xl text-[#8C4250]">Sepiso Mubita</p>
                  <p className="mt-2 text-xs text-[#654A4E]">Mum’s Portrait Frame</p>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#332022]/20 via-transparent to-transparent"
              />
            </div>

            <div className="mt-4 flex items-center justify-between gap-3 px-1">
              <div>
                <h3 className="font-script text-3xl leading-none text-[#8C4250]">Sepiso Mubita</h3>
                <p className="mt-1 text-xs tracking-wide text-[#654A4E]">Our Beautiful Mother</p>
              </div>

              <input
                ref={mumInputRef}
                type="file"
                accept="image/*"
                onChange={handleMumUpload}
                className="sr-only"
                aria-label="Upload a photo of Mum"
              />
              <button
                type="button"
                onClick={() => mumInputRef.current?.click()}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[#E6D4C3] bg-[#FFFDF9] px-3 py-1.5 text-xs font-medium text-[#8C4250] transition-colors hover:bg-[#FBEAE8] whitespace-nowrap shrink-0"
              >
                <Camera className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Change Photo</span>
              </button>
            </div>
          </div>
        </motion.div>

        {/* Six heart-shaped spaces for the six children */}
        <div className="mt-14 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6 lg:gap-5">
          {CHILDREN_TRIBUTES.map((child, idx) => {
            const activePhoto = childPhotos[child.id] ?? child.photoUrl;
            const isCustom = Boolean(childPhotos[child.id]);
            const hasErr = childErrors[child.id];

            return (
              <motion.div
                key={child.id}
                initial={{ opacity: 0, y: 16, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex flex-col items-center text-center"
              >
                <div className="group relative aspect-square w-36 sm:w-40 lg:w-full max-w-[170px]">
                  <div
                    className="h-full w-full bg-[#FBEAE8]"
                    style={{ clipPath: 'url(#heart-photo-clip)' }}
                  >
                    {!hasErr ? (
                      <img
                        src={activePhoto}
                        alt={`${child.name} heart photo frame`}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setChildErrors((prev) => ({ ...prev, [child.id]: true }))
                        }
                        style={
                          isCustom ? undefined : { objectPosition: child.photoPosition }
                        }
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-[#FBEAE8]">
                        <span className="font-script text-2xl text-[#8C4250]">{child.name}</span>
                      </div>
                    )}
                  </div>

                  {/* Delicate champagne-gold heart locket outline */}
                  <svg
                    viewBox="0 0 100 100"
                    className="pointer-events-none absolute inset-0 h-full w-full"
                    aria-hidden="true"
                  >
                    <path
                      d="M50,92 C47,90 6,62 6,34 C6,17 19,6 34,6 C42,6 47,10 50,16 C53,10 58,6 66,6 C81,6 94,17 94,34 C94,62 53,90 50,92 Z"
                      fill="none"
                      stroke="#C9A46C"
                      strokeWidth="2.2"
                    />
                  </svg>
                </div>

                <h3 className="font-script mt-3 text-3xl text-[#8C4250]">{child.name}</h3>

                <label className="mt-1 inline-flex min-h-9 cursor-pointer items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium text-[#654A4E] transition-colors hover:bg-[#FBEAE8] hover:text-[#8C4250] whitespace-nowrap">
                  <Camera className="h-3 w-3" aria-hidden="true" />
                  <span>{isCustom ? 'Change Photo' : 'Add Photo'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleChildUpload(child.id, e)}
                    className="sr-only"
                  />
                </label>
              </motion.div>
            );
          })}
        </div>

        {/* Caption & optional reset control */}
        <div className="mt-12 text-center">
          <p className="mx-auto max-w-2xl text-lg font-medium italic text-[#654A4E] sm:text-xl">
            “Six beautiful lives, one extraordinary mother, and a love that will last forever.”
          </p>

          {hasCustomPhotos && (
            <button
              type="button"
              onClick={handleResetPhotos}
              className="mt-4 inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[#E6D4C3] bg-[#FDF6F0] px-4 py-2 text-xs font-medium text-[#654A4E] transition-colors hover:bg-[#FBEAE8]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Restore Original Photos</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
