import { useForm } from "react-hook-form";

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
        <>
            <form onSubmit={handleSubmit(onSubmit)}>
                <label htmlFor="prenom">prénom</label>
                {/*input prenom*/}
                <input
                    id="prenom"
                    type="text"
                    {...register("prenom", {
                        required: "veillez remplir le champ"
                    })}
                />
                {/*gestion d'erreur prenom*/}
                {errors.prenom && (
                    <p>
                        {errors.prenom.message}
                    </p>
                )}
                {/*input nom*/}
                <label htmlFor="nom">nom</label>
                <input
                    id="nom"
                    type="text"
                    {...register("nom", {
                        required: "veillez remplir le champ"
                    })}
                />
                {/*gestion d'erreur nom*/}
                {errors.nom && (
                    <p>
                        {errors.nom.message}
                    </p>
                )}
                {/*input age*/}
                <label htmlFor="age">age</label>
                <input
                    id="age"
                    type="number"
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
                    <p>
                        {errors.age.message}
                    </p>
                )}
                {/*input email*/}
                <label htmlFor="email">email</label>
                <input
                    id="email"
                    type="email"
                    {...register("email", {
                        required: "veillez remplir le champ"
                    })}
                />
                {/*gestion d'erreur email*/}
                {errors.email && (
                    <p>
                        {errors.email.message}
                    </p>
                )}
                {/*input mdp*/}
                <label htmlFor="motDePasse">mot de passe</label>
                <input
                    id="motDePasse"
                    type="password"
                    {...register("motDePasse", {
                        required: "veillez remplir le champ"
                    }
                    )}
                />
                {/*gestion d'erreur mdp*/}
                {errors.motDePasse && (
                    <p>
                        {errors.email?.message}
                    </p>
                )}
                <button type="submit">validé</button>
            </form>
        </>
    )
};
export default RegisterForm