import { useTranslation } from 'react-i18next';
import QuoteMain from '../banner/quote';

import './home.css'

function Home() {

    const { t } = useTranslation('home');

    return(
        <>
            <QuoteMain />
            <div className='flex flex-col md:flex-row h-full'>
                    <div className=" flex flex-col w-full md:w-3/4 mr-2 icon h-100" />  
                
                    <div className="bgMain flex flex-col w-full p-3 justify-center">
                        <h1 className="text-5xl sombra myName">Gabriel ?</h1>
                        <h2 className="prns divider text-lg sombra">{t('pron')}</h2>    
                            
                        <div className='space' />

                        <div className='coolText'>
                            <p>{t("about")}</p>
                        </div>
                </div>
            </div>
            
        </>
    );
}

export default Home;
