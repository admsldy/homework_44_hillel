import {  useContext } from 'react';
import {Theme, Language} from '../context/AppContext.jsx';


const Content = () => {
    const theme = useContext(Theme);
    const language = useContext(Language);

    return (
        <section>
            <p>Вибрана тема: {theme}</p>
            <p>Вибрана мова: {language}</p>
        </section>
    )
}

export default Content;