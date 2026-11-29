import styles from './CardAnime.module.css';


function CardAnime({ titulo, genero, ano, episodios, capa }) {
    return (
        <div className={styles.card}>
            <img src={capa} alt={`Capa de ${titulo}`} className={styles.imagem} />
            <h3>{titulo}</h3>
            <ul>
                <li><strong>Gênero:</strong> {genero}</li>
                <li><strong>Ano:</strong> {ano}</li>
                <li><strong>Episódios:</strong> {episodios}</li>
            </ul>
        </div>
    );
}

export default CardAnime;