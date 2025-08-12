import {  useContext } from 'react';
import {Theme, Language} from '../context/AppContext.jsx';
import Content from './Content.jsx'

const Page = () => {
    const theme = useContext(Theme);
    const language = useContext(Language);

    return (
        <div>
            <h1>Тема: {theme}</h1>
            <h2>Мова: {language}</h2>
            <Content />
        </div>
    )
}

export default Page;