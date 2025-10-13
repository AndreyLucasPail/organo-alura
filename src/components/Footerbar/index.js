import './Footerbar.css'

const Footerbar = () => {
    return (
        <footer className="footerbar">
            <section>
                <a href="facebook.com" target="_blank">
                    <img src="images/fb.png" alt="" />
                </a>


                <a href="twitter.com" target="_blank">
                    <img src="images/tw.png" alt="" />
                </a>

                <a href="instagram.com" target="_blank">
                    <img src="images/ig.png" alt="" />
                </a>
            </section>
            <section>
                <img src="images/logo.png" alt="" />
            </section>
            <section>
                <p>
                    Desenvolvido por Alura.
                </p>
            </section>
        </footer>
    );
}

export default Footerbar;