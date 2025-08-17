
const fetchSeries= async (url,theDiv)=>
{
    try
    {
        let response=await fetch(url)
        if(response.ok)
        {
            response=await response.json()
            if(response.results.length>0)
            {
                return showResults(response.results,theDiv)        
            }
           
        }
        else
        {
            throw new Error('The API Cant be Fetched!!!')
        }
    }
    catch(Error)
    {
        console.error(Error.message)
    }
}


const showResults=(allSeries,theDiv)=>
{
   allSeries.forEach((series)=>
{
    const image=document.createElement('img')
    if(series.poster_path)
    {
        image.src=`https://image.tmdb.org/t/p/w500${series.poster_path}`
    }
    else
    {
        image.alt="The image cant be loaded"
    }
   
    theDiv.appendChild(image)
})
    
}


const onTheAir= async ()=>
{
    const onTheAirDiv=document.getElementById('onTheAir')
    const onTheAirUrl=`https://api.themoviedb.org/3/tv/on_the_air?api_key=15b2f92d30addab5270faf0311e376d3`

    const allSeries= await fetchSeries(onTheAirUrl,onTheAirDiv)

    return allSeries

}


const airingToday= async ()=>
{
    const airingTodayDiv=document.getElementById('airingToday')
    const airingTodayUrl=`https://api.themoviedb.org/3/tv/airing_today?api_key=15b2f92d30addab5270faf0311e376d3`
    
    const allSeries= await fetchSeries(airingTodayUrl,airingTodayDiv)
    
    return allSeries
    
}



const popularSeries= async ()=>
    {
        const popularDiv=document.getElementById('popular')
        const popularUrl=`https://api.themoviedb.org/3/tv/popular?api_key=15b2f92d30addab5270faf0311e376d3`
    
        const allSeries= await fetchSeries(popularUrl,popularDiv)
    
        return allSeries
    
    }
const top_rated_Series= async ()=>
    {
        const top_rated_Div=document.getElementById('top_rated')
        const top_rated_Url=`https://api.themoviedb.org/3/tv/top_rated?api_key=15b2f92d30addab5270faf0311e376d3`
        
        const allSeries= await fetchSeries(top_rated_Url,top_rated_Div)
        
        return allSeries
        
    }
       

window.onload=()=>
{
    onTheAir()
    airingToday()
    popularSeries()
    top_rated_Series()
}