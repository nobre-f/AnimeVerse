import styles from './Home.module.css';

function Home() {
    return (
        <div className={styles.container}>
            <div className={styles.banner}>
                <h1>Bem-vindo ao AnimeVerse!</h1>
                <p>Explore os melhores títulos, descubra novas histórias e acompanhe seus animes favoritos em um só lugar.</p>
            </div>

            <div className={styles.destaques}>
                <div className={styles.cardDestaque}>
                    <h3>Curadoria Selecionada</h3>
                    <p>Uma seleção com os grandes sucessos da animação japonesa e clássicos modernos.</p>
                </div>

                <div className={styles.cardDestaque}>
                    <h3>Ficha Técnica</h3>
                    <p>Consulte rapidamente o gênero, ano de lançamento e total de episódios de cada obra.</p>
                </div>

                <div className={styles.cardDestaque}>
                    <h3>Ação e Fantasia</h3>
                    <p>Foco nos maiores destaques do gênero Shonen e narrativas sombrias.</p>
                </div>
            </div>
        </div>
    );
}

export default Home;