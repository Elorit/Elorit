import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faQuoteLeft, faQuoteRight } from "@fortawesome/free-solid-svg-icons";

import { useState } from 'react';
import { useTranslation } from 'react-i18next';

function QuoteMain() {

    const { t } = useTranslation('home');

    const quotes = t('quotes', { returnObjects: true });
    const list = Array.isArray(quotes) ? quotes : [];

    const [randomNumber] = useState(() => Math.floor(Math.random() * quotes.length));
    
    return(

        <div className='quote'>
            <div className='flex flex-row justify-around text-amber-50 text-lg md:text-2xl font-mono italic py-3 text-justify'>
                <FontAwesomeIcon icon={faQuoteLeft} />
                <h2>{list[randomNumber]}</h2>
                <FontAwesomeIcon icon={faQuoteRight} />
            </div>
        </div>

    );
    
}

export default QuoteMain;

