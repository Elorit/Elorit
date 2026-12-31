
//import Tooltip from "../buttonToggles/tooltip";
import './banner.css';

import Navigation from './navigation';
import Vgen from '../assets/VgenIco.png'

import { useTranslation } from 'react-i18next';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCrosshairs } from "@fortawesome/free-solid-svg-icons";
import { faTwitter, faTiktok, faBluesky, faYoutube } from '@fortawesome/free-brands-svg-icons';




function SocialsCard() {
    return(

        <nav className="socials">
            <ul className="flex flex-row justify-center md:justify-around py-2 h-auto md:h-11 items-center">
                <li>
                        <a className='inline-flex items-center gap-1.5 bg-(--detail)' href="https://vgen.co/Elorit" target="_blank">
                            <img src={Vgen} className='size-6 md:size-5.5' /> <span className='hidden md:inline'>Vgen</span>
                        </a>
                </li>
                <li>
                        <a className='inline-flex items-center gap-1.5' href="https://x.com/elorit_vamp" target="_blank" >
                            <FontAwesomeIcon icon={faTwitter} /> <span className='hidden md:inline'>Twitter</span>  
                        </a>

                </li>
                <li>
                        <a className='inline-flex items-center gap-1.5' href="https://bsky.app/profile/elorit.bsky.social" target="_blank">
                            <FontAwesomeIcon icon={faBluesky} /> <span className='hidden md:inline'>Bluesky</span> 
                        </a>
                </li>
                <li>
                        <a className='inline-flex items-center gap-1.5' href="https://www.tiktok.com/@elori_t" target="_blank">
                            <FontAwesomeIcon icon={faTiktok} /> <span className='hidden md:inline'>Tiktok </span>
                        </a>
                </li>
                <li>
                        <a className='inline-flex items-center gap-1.5' href="https://artfight.net/~elorit" target="_blank">
                            <FontAwesomeIcon icon={faCrosshairs} /> <span className='hidden md:inline'>Artfight</span>
                        </a>
                </li>
                <li>
                        <a className='inline-flex items-center gap-1.5' href="https://www.youtube.com/@elorit2" target="_blank">
                            <FontAwesomeIcon icon={faYoutube} /> <span className='hidden md:inline'>Youtube</span>
                        </a>
                </li>
            </ul>
        </nav>
    );
}





function BannerMain() {

    const { t } = useTranslation();

    return(
        <>
            <div className='bgMain rounded-t-lg' id='top'>
                <Navigation />
                <div className='BannerHome'>
                    <h1>{t('welcome')}</h1>
                </div>
                <SocialsCard />
            </div>
        </>
    );
}

export default BannerMain;