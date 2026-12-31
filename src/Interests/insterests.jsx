import './interests.css';
import Tooltip from '../banner/buttonToggles/tooltip';

import Disc from '../assets/disco.png'

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleInfo, faSpiral } from "@fortawesome/free-solid-svg-icons";

import { useState } from 'react';

import HSHA from '../assets/hshathumbnail.jpg'
import Arizinho from '../assets/arizinhothumbnail.jpg'
import Vocaloid from '../assets/vocaloidthumb.jpg'

import { useTranslation } from 'react-i18next';

const images = Object.entries(
    import.meta.glob('../assets/random/*.{png,jpg,jpeg,webp,gif}', {
        eager: true,
        import: 'default',
    })
)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, url]) => url);

const credits = ['shiryunno', 'Andreno', 'Elorit'];

function RandomImg({ className = '' }) {
    const [idx] = useState(() => {
        if (images.length === 0) return -1;
        return Math.floor(Math.random() * images.length);
    });

    if (idx < 0) return null;

    const src = images[idx];
    const credit = credits[idx] ?? '';

    return (
        <Tooltip text={credit ? `Art by ${credit}` : ''}>
        <img src={src} alt={credit || 'Random artwork'} className={className} />
        </Tooltip>
    );
}

function Interests() {

        const { t } = useTranslation('interests');
    
        const trivia = t('trivia', { returnObjects: true });
        const lista = Array.isArray(trivia) ? trivia : [];
    
        const [randomNumber] = useState(() => Math.floor(Math.random() * trivia.length));

    return(
        <>

            
            <div className='quote'>
                 <div className='flex flex-row justify-around text-amber-50 text-lg md:text-2xl font-mono italic py-3 text-justify'>
                        <h1> {t("likes")} </h1>
                </div>
             </div> 
            
                <div className="bgMain flex flex-row p-3 w-full justify-center gap-5">
                    
                    <div className=" flex flex-col  w-1/2 mr-2 YEAH h-auto" /> 
                    
                    <div className='flex flex-col w-full'>

                        <div className='bg-(--detail) h-fit w-full text-lg sm:text-2xl text-amber-50 font-serif p-1'>
                            <FontAwesomeIcon icon={faCircleInfo} className='text-2xl' />
                            <span> fun fact:</span>
                        </div>

                        <p className='bg-black/30 text-lg font-mono text-amber-50 p-2 mt-2'>
                            {lista[randomNumber]}
                        </p>

                    </div>

                </div>
                
                <div className='umStarDivider my-2' />

                <div className="bgMain flex flex-row p-3 w-full justify-center gap-5 int">
                    <div className="bgMain flex flex-col md:flex-row justify-center gap-3">
                        <div>
                            <h2 className='text-lg text-(--detail) font-serif'><FontAwesomeIcon icon={faSpiral} />{t("games")}</h2>
                            <p className='int'>{t("gamelist")}</p>
                        </div>
                        <div className="w-full introverted" />
                        <div className='text-end'>
                            <h2 className='text-lg text-(--detail) font-serif'> {t("series")} <FontAwesomeIcon icon={faSpiral} /></h2>
                            <p className='int'>{t("seriesList")}</p>
                        </div>
                    </div>
                </div>
                
                <div className='umStarDivider my-2' />

                <div className='relative my-2 int grid'>
                    <img src={Disc} className='disco' />
                    <div className="md:-mt-120 bgMain flex flex-col p-3 w-90 sm:w-150 h-fit gap-5 z-10 justify-self-end">
                        <h2 className='font-serif font-bold text-5xl text-amber-50 vermelho'>Playlist ⋆⭒˚.⋆</h2>
                        <div className='starSparkles' />

                        <p className=''>{t("playlistAbout")}</p>

                        <div className='flex flex-row md:flex-col gap-4'>
                            
                            <div className='flex flex-col md:flex-row gap-4 bg-black/20 p-2 w-1/2 sm:w-auto'>
                                <a href='https://music.youtube.com/playlist?list=PLHj-vCSpoCxZhTLdoeNMRWX4BfIAdg1Om' target='_blank'><img className='playCapa' src={HSHA} /></a>
                                <div>
                                    <h3 className='text-start'>HSHA do youtube</h3>

                                    <p className='hidden md:inline'> {t("Hsha")} </p>

                                </div>
                            </div>

                            

                            <div className='flex flex-col md:flex-row-reverse gap-4 bg-black/20 p-2 w-1/2 sm:w-auto'>
                            
                                <a href='https://music.youtube.com/playlist?list=PLHj-vCSpoCxZpQl5gyeNFJM7upWOhttii' target='_blank'><img className='playCapa' src={Vocaloid} /></a>
                                <div>
                                    <h3 className='text-start'>Vocaloid</h3>
                                    <p className='hidden md:inline'> {t("Vocaloid")} </p>
                                </div>
                            </div>

                            

                            <div className='flex flex-col md:flex-row gap-4 bg-black/20 p-2 w-1/2 sm:w-auto'>
                                <a href='https://music.youtube.com/playlist?list=PLQcSBflGg41o' target='_blank'><img className='playCapa' src={Arizinho} /></a>
                                <div>
                                    <h3 className='text-start'>Arizinho</h3>
                                    <p className='hidden md:inline'> {t("Arizinho")} </p>
                                </div>
                            </div>

                        </div>
                    </div>
                    
                    
                </div>
            
        </>
    );
}

export default Interests;
