import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import "./filme-info.css"
import { toast } from "react-toastify";

import api from "../../services/api";

function Filme() {
    const { id } = useParams();
    const [filme, setFilme] = useState({});
    const [ loading, setLoading] = useState(true);
    const navigate = useNavigate ();

    useEffect(() => {
        async function loadFilme() {
        await api.get(`/movie/${id}` , {
            params:{
                api_key: "a7709c48bb66f66e4ac0a5f5d182836d",
                linguage: "pt-BR",
            }
        }) 
         .then((response) => {
            setFilme(response.data);
            setLoading(false);
         })
         .catch(()=>{
            navigate("/", { replace:true });
            return;
         })
        }
        loadFilme();

        return() => {
            console.log("componente foi desmontado")
        }
    }, [navigate, id ]);

    function SalvarFilme(){
        const minhaLista = localStorage.getItem("@primeflix")

        let filmesSalvos = JSON.parse(minhaLista) || [];

        const hasFilme = filmesSalvos.some( (filmesSalvos) => filmesSalvos.id === filme.id)

        if(hasFilme){
            toast.warn("Esse filme ja está na sua lista");
            return
        }

        filmesSalvos.push(filme);
        localStorage.setItem("@primeflix", JSON.stringify(filmesSalvos));
        toast.success("Filme salvo com sucesso")

    }

    if(loading){
        return(
            <div className="filme-info">
                <h1>Carregando detalhes...</h1>
            </div>
        )
    }

    return(
        <div className="filme-info">
            <h1>{filme.title}</h1>
            <img src={`https://image.tmdb.org/t/p/original/${filme.backdrop_path}`} alt={filme.title}></img>
            <h3>Sinopse</h3>
            <span>{filme.overview}</span>

            <strong>Avaliação: {filme.vote_average} / 10</strong>

            <div className="area-buttons">
                <button onClick={SalvarFilme}>Salvar</button>
                <button>
                    <a target="blank" rel="external" href={`https://youtube.com/results?search_query=${filme.title} Trailer`}>
                        Trailer
                    </a>
                </button>
            </div>
        </div>
    )
}

export default Filme