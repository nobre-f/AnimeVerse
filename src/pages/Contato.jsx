import styles from './Contato.module.css';

function Contato() {
    function handleSubmit(event) {
        event.preventDefault();
        alert('Sugestão enviada com sucesso! Obrigado pelo contato.');
    }

    return (
        <div className={styles.container}>
            <div className={styles.cabecalho}>
                <h1>Entre em Contato</h1>
                <p>Tem alguma sugestão de anime para o catálogo ou dúvida sobre o projeto? Mande uma mensagem!</p>
            </div>

            <form className={styles.formulario} onSubmit={handleSubmit}>
                <div className={styles.campo}>
                    <label htmlFor="nome">Seu Nome</label>
                    <input type="text" id="nome" placeholder="Digite seu nome" required />
                </div>

                <div className={styles.campo}>
                    <label htmlFor="email">Seu E-mail</label>
                    <input type="email" id="email" placeholder="seuemail@exemplo.com" required />
                </div>

                <div className={styles.campo}>
                    <label htmlFor="mensagem">Sugestão ou Mensagem</label>
                    <textarea id="mensagem" rows="4" placeholder="Escreva sua sugestão de anime..." required></textarea>
                </div>

                <button type="submit" className={styles.botao}>Enviar Mensagem</button>
            </form>
        </div>
    );
}

export default Contato;