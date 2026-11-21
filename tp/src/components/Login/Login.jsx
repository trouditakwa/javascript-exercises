
import { useState } from "react";
import styles from "./Login.module.css";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState({});

    function handleSubmit(e) {
        e.preventDefault();
        let newError = {};

        if (!email.trim()) {
            newError.email = "veuillez introduire votre email";
        }
        else if (!/\S+@\S+/.test(email)) {
            newError.email = "adresse email invalide";
        }

        if (!password.trim()) {
            newError.password = "veuillez introduire votre password";
        }
        else if (password.length < 8) {
            newError.password = "la taille de mot de passe doit etre au moins 8 lettres";
        }
        else if (!/[A-Z]/.test(password)) {
            newError.password = "le password doit contenir au moins une lettre majuscule";
        }
        else if (!/[0-9]/.test(password)) {
            newError.password = "le password doit contenir au moins un chiffre";
        }
        else if (!/[^a-zA-Z0-9]/.test(password)) {
            newError.password = "le password doit contenir au moins un caractére spécial";
        }

        setError(newError);
        console.log(newError);

        if (Object.keys(newError).length === 0) {
            alert("connexion valide");
            console.log(email + " " + password);
        }
    }

    return (
        <div className={styles.container}>
            <form className={styles.form} onSubmit={handleSubmit}>

                <h2 className={styles.title}>Connexion</h2>

                <label className={styles.label} htmlFor="email">Email</label>
                <input
                    className={styles.input}
                    type="email"
                    id="email"
                    placeholder="Choisir votre email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                {error.email && (
                    <span className={styles.error}>{error.email}</span>
                )}

                <label className={styles.label} htmlFor="password">Password</label>
                <input
                    className={styles.input}
                    type="password"
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                {error.password && (
                    <span className={styles.error}>{error.password}</span>
                )}

                <button className={styles.button} type="submit">
                    Se connecter
                </button>

            </form>
        </div>
    );
}

export default Login;
