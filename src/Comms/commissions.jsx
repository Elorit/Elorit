
import './commissions.css';

import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import meta from '../data/commissionsMeta.json';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleInfo } from "@fortawesome/free-solid-svg-icons";
import { faCircleXmark } from '@fortawesome/free-regular-svg-icons';
import { galleriesByFolder } from '../utils/commissionGalleries';


function CommissionGallery({ folder, fallbackCover }) {

  const photos = folder ? galleriesByFolder[folder] ?? [] : [];
  const list = photos.length > 0 ? photos : [fallbackCover].filter(Boolean);

  if (list.length === 0) return null;

  return (
    <div className="">
      {list.length > 1 && (
        <div className="justify-center flex-row flex flex-wrap gap-2">
                    {list.map((src) => (
                        <img src={src} alt="" className="h-auto md:h-75" />
                    ))}
        </div>
      )}
    </div>
  );
}

const coverModules = import.meta.glob('../assets/commissions/*.png', {
  eager: true,
  import: 'default',
});

const coversByFile = Object.fromEntries(
  Object.entries(coverModules).map(([path, url]) => [path.split('/').pop(), url])
);

const CATEGORY_ORDER = ['illustrations', 'vtuber','extra', 'ych'];

function CommissionsPage() {
    const { t } = useTranslation('commissions');
    const [selectedId, setSelectedId] = useState(null);

    useEffect(() => {
      if (!selectedId) return;

      const handleKeyDown = (e) => {
        if (e.key === 'Escape') {
          setSelectedId(null);
        }
      };

      window.addEventListener('keydown', handleKeyDown);

      return () => {
        window.removeEventListener('keydown', handleKeyDown);
      };
    }, [selectedId]);

  const items = useMemo(() => {
    return meta.map((m) => {
      const localized = t(`items.${m.id}`, { returnObjects: true }) || {};
      return {
        ...m,
        ...localized,
        coverUrl: coversByFile[m.capaFodona] || '',
        addons: Array.isArray(localized.addons) ? localized.addons : [],
        price: Array.isArray(localized.price) ? localized.price : [],
      };
    });
  }, [t]);

  const grouped = useMemo(() => {
    return CATEGORY_ORDER.map((category) => ({
      category,
      label: t(`categories.${category}`),
      items: items.filter((item) => item.category === category),
    }));
  }, [items, t]);

  const selected = items.find((item) => item.id === selectedId) || null;

  return (
    <section>
        <div className='justify-center items-center'>
            <h1 className="text-xl font-bold font-serif text-amber-50 mt-5 text-center">
                <FontAwesomeIcon icon={faCircleInfo} 
                className='text-2xl'
                />
                {t('title')}
            </h1>
        </div>

      {grouped.map((group) => (
        <div key={group.category} className="my-10">
        <div className='flex flex-row items-center justify-around commsType mb-3'>
                    <h3>{group.label}</h3>
                    <div className='starDivider' />
        </div>
          

        <div className="flex flex-wrap flex-row gap-5 justify-center text-center">
                {group.items.map((item) => (
                    <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                        e.preventDefault();
                        setSelectedId(item.id);
                    }}
                    >
                    <span className='commTittle'>
                        {item.name}
                    </span>

                    {item.coverUrl && (
                        <img
                        src={item.coverUrl}
                        alt={item.name}
                        className="commButtonType1"
                        />
                    )}

                    </a>
                ))}
            </div>
        </div>
      ))}

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedId(null)}
          className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center bg-black/90 px-6 py-6 sm:py-10"
        >
        <div
            onClick={(e) => e.stopPropagation()}
            className="w-full h-full max-w-2xl"
          >
            <div className="flex items-center justify-between gap-4">
                <h3 className="InfoTitle">{selected.name}</h3>
                <button
                    type="button"
                    onClick={() => setSelectedId(null)}
                    className="cursor-pointer"
                >
                    <FontAwesomeIcon 
                    icon={faCircleXmark} 
                    className='text-4xl sm:text-3xl text-(--detail)'
                    />
                </button>
            </div>
            <div className='starSparkles' />

            <p className="infoDetail">{selected.includes}</p>

            <ul className="infoDetail">
              {selected.price.map((p) => (
                <>
                <li key={p.label} className="flex justify-between">
                  <span>{p.label}</span>
                  <span>{p.value}</span>
                </li>
                <div className='lineDivider' />
                </>
              ))}
            </ul>

            <h3 className='text-center comm'>addons:</h3>
                {selected.addons.length > 0 ? (
                <ul className="font-mono text-lg text-amber-50 text-justify tracking-wide mt-5">
                    {selected.addons.map((addon, index) => (
                        <li key={`${selected.id}-addon-${index}`}>{addon}</li>
                    ))}
                </ul>
                ) : (
                    <p className="font-mono text-lg text-center tracking-wide mt-5 text-zinc-400">{t('noAddons')}</p>
                )}

            <h3 className='text-center comm'>{t('examplesTitle')}</h3>
            <CommissionGallery
                key={selected.id}
                folder={selected.galleryFolder}
                fallbackCover={selected.coverUrl}
                alt={selected.name}
            />
          </div>
        </div>
      )}
    </section>
  );
}

function Commissions() {
    return(

        <>
            <div className='commsQuote'>
                <div className='flex flex-row justify-around text-amber-50 font-mono italic py-3'>
                    <h2>Commissions: Open</h2>
                    <h2>Art-Trades: Ask</h2>
                    <h2>Collabs: Friends only</h2>
                </div>
            </div>

            <div className="bgMain flex flex-col w-full p-3 justify-center">
                <div>
                    <CommissionsPage />
                </div>

            </div>
        </>
    );
}

export default Commissions;