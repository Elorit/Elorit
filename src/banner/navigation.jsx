import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHouse , faPalette, faHeart } from "@fortawesome/free-solid-svg-icons";
import { useTranslation } from 'react-i18next';
import ToggleLang from './buttonToggles/toggle';

import { Link } from 'react-router-dom';

function Navigation() {

    const { t } = useTranslation();

    return(
        <>
        
            <div className="h-auto md:h-18 flex flex-col md:flex-row items-center md:items-baseline justify-between gap- px-3 pt-3 overflow-hidden">
                <nav className='order-last md:order-first '>
                    <ul className='flex flex-row gap-2.5 items-center navigation'>
                        <li>
                            <Link to="/" className='whitespace-nowrap'> 
                                <FontAwesomeIcon className='shrink-0' icon={faHouse} /> 
                                Home
                            </Link>
                        </li>
                        <li>
                            <Link to="/commissions" className='whitespace-nowrap'> 
                                <FontAwesomeIcon className='shrink-0' icon={faPalette} />
                                {t('commissions')}
                            </Link>
                        </li>
                        <li>
                            <Link to="/interests" className='whitespace-nowrap'> 
                                <FontAwesomeIcon className='shrink-0' icon={faHeart} />
                                {t('interests')}
                            </Link>
                        </li>
                    </ul>
                </nav>
                    
                <span className='order-first md:order-last self-end md:self-auto'>
                    <ToggleLang />
                </span>
            </div>
        </>

    );
}

export default Navigation;