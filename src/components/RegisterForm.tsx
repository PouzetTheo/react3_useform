import { useForm } from "react-hook-form";
import "./RegisterForm.css";

// le type de donné attendu
type FormData = {
    prenom: string;
    nom: string;
    age: number;
    email: string;
    motDePasse: string
};
// ma fonction d'enrengistrement du formulaire
function RegisterForm() {
    const { register, handleSubmit, formState: { errors } } = useForm<FormData>();
    const onSubmit = (data: FormData) => {
        console.log(data);
    }
    return (
        <div className="register-container">
            <div className="confetti"></div>
            <div className="confetti"></div>
            <div className="confetti"></div>
            <div className="confetti"></div>
            <div className="confetti"></div>
            <h1 className="register-title">🎉 Anniversaire de Arthur 🎉</h1>
            <form onSubmit={handleSubmit(onSubmit)} className="register-form">
                <div className="form-group">
                    <label htmlFor="prenom" className="register-label">prénom</label>
                    {/*input prenom*/}
                    <input
                        id="prenom"
                        type="text"
                        className="register-input"
                        {...register("prenom", {
                            required: "veillez remplir le champ"
                        })}
                    />
                    {/*gestion d'erreur prenom*/}
                    {errors.prenom && (
                        <p className="error-message">
                            {errors.prenom.message}
                        </p>
                    )}
                </div>

                {/*input nom*/}
                <div className="form-group">
                    <label htmlFor="nom" className="register-label">nom</label>
                    <input
                        id="nom"
                        type="text"
                        className="register-input"
                        {...register("nom", {
                            required: "veillez remplir le champ"
                        })}
                    />
                    {/*gestion d'erreur nom*/}
                    {errors.nom && (
                        <p className="error-message">
                            {errors.nom.message}
                        </p>
                    )}
                </div>

                {/*input age*/}
                <div className="form-group">
                    <label htmlFor="age" className="register-label">age</label>
                    <input
                        id="age"
                        type="number"
                        className="register-input"
                        {...register("age", {
                            required: "L'âge est obligatoire",
                            min: {
                                value: 18,
                                message: "Vous devez avoir au moins 18 ans"
                            }
                        })}
                    />
                    {/*gestion d'erreur age*/}
                    {errors.age && (
                        <p className="error-message">
                            {errors.age.message}
                        </p>
                    )}
                </div>

                {/*input email*/}
                <div className="form-group">
                    <label htmlFor="email" className="register-label">email</label>
                    <input
                        id="email"
                        type="email"
                        className="register-input"
                        {...register("email", {
                            required: "veillez remplir le champ"
                        })}
                    />
                    {/*gestion d'erreur email*/}
                    {errors.email && (
                        <p className="error-message">
                            {errors.email.message}
                        </p>
                    )}
                </div>

                {/*input mdp*/}
                <div className="form-group">
                    <label htmlFor="motDePasse" className="register-label">mot de passe</label>
                    <input
                        id="motDePasse"
                        type="password"
                        className="register-input"
                        {...register("motDePasse", {
                            required: "veillez remplir le champ"
                        }
                        )}
                    />
                    {/*gestion d'erreur mdp*/}
                    {errors.motDePasse && (
                        <p className="error-message">
                            {errors.motDePasse.message}
                        </p>
                    )}
                </div>

                <button type="submit" className="submit-btn">🎂 Valider 🎂</button>
            </form>
        </div>
    )
};
export default RegisterForm