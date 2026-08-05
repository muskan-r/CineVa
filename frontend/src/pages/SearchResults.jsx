import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

import Navbar from "../components/layout/Navbar";
import MovieCard from "../components/movie/MovieCard";

import { searchMovies } from "../services/movieService";


const SearchResults = () => {

    const [searchParams] = useSearchParams();

    const query = searchParams.get("query");

    const [movies,setMovies] = useState([]);
    const [loading,setLoading] = useState(true);



    useEffect(()=>{

        if(query){
            fetchResults();
        }

    },[query]);



    const fetchResults = async()=>{

        try{

            const data = await searchMovies(query);

            setMovies(data);

        }
        catch(error){

            console.log(
                "Search Error:",
                error
            );

        }
        finally{

            setLoading(false);

        }

    };



    if(loading){

        return(

            <div className="min-h-screen bg-zinc-950 text-white">

                <Navbar/>

                <div className="flex justify-center items-center h-screen">

                    <h1 className="text-3xl font-bold">
                        Searching Movies...
                    </h1>

                </div>

            </div>

        );

    }



    return(

        <div className="min-h-screen bg-zinc-950 text-white">

            <Navbar/>


            <div className="max-w-7xl mx-auto px-6 pt-28 pb-16">


                <h1 className="text-4xl font-bold mb-10">

                    Search Results for:
                    <span className="text-red-500">
                        {" "}{query}
                    </span>

                </h1>



                <div className="
                    grid
                    gap-8
                    sm:grid-cols-2
                    lg:grid-cols-4
                ">


                {
                    movies.map((movie)=>(

                        <MovieCard
                            key={movie.movieId}
                            movie={movie}
                        />

                    ))
                }


                </div>


            </div>


        </div>

    );

};


export default SearchResults;