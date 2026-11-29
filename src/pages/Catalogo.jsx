import CardAnime from '../components/CardAnime';
import Jujustu from '../assets/Jujutsu.jpg';
import Demon from '../assets/Demon.jpg';
import Atack from '../assets/Atack.jpg';
import styles from './Catalogo.module.css';

function Catalogo() {
    return (
        <div className={styles.container}>
            <h1>Catálogo de Animes</h1>

            <div className={styles.lista}>
                <CardAnime 
                    titulo="Jujutsu Kaisen" 
                    genero="Ação / Fantasia Sombria" 
                    ano="2020" 
                    episodios="47" 
                    capa={Jujustu}
                />

                <CardAnime 
                    titulo="Demon Slayer" 
                    genero="Ação / Fantasia Sombria" 
                    ano="2019" 
                    episodios="63" 
                    capa={Demon}
                />

                <CardAnime 
                    titulo="Attack on Titan" 
                    genero="Ação / Fantasia Sombria" 
                    ano="2013" 
                    episodios="89" 
                    capa={Atack}
                />
            </div>
        </div>
    );
}

export default Catalogo;