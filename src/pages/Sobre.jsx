import styles from './Sobre.module.css';

function Sobre() {
    return (
        <div className={styles.container}>
            <div className={styles.cardSobre}>
                <h1>Sobre o AnimeVerse</h1>
                <p>
                    O AnimeVerse foi criado para reunir informações diretas e organizadas sobre os principais sucessos da animação japonesa, facilitando a descoberta de novas histórias e o acompanhamento de fichas técnicas.
                </p>
            </div>

            <div className={styles.tecnologias}>
                <h2>Tecnologias Utilizadas</h2>
                <div className={styles.listaTech}>
                    <div className={styles.itemTech}>
                        <h3>React</h3>
                        <p>Componentização e reutilização de interface através de props.</p>
                    </div>

                    <div className={styles.itemTech}>
                        <h3>React Router</h3>
                        <p>Navegação fluida entre páginas sem recarregar o navegador.</p>
                    </div>

                    <div className={styles.itemTech}>
                        <h3>CSS Modules</h3>
                        <p>Isolamento de estilos por componente para evitar conflitos globais.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Sobre;