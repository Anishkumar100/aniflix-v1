// fetchMyMovies() is used in every function required to fetch api's for code reusability
const fetchMyMovies=async (url)=>
{
    try
    {
    const response=await fetch(url)
    if(response.ok)
    {
        return await response.json()
       
    }
    else
    {
        throw new Error('The API not working!!!!!')
    }
}
catch(Error)
{
    console.log(Error.message)
}
}

const trendingNow=async ()=>
{
    const url=`https://api.themoviedb.org/3/trending/movie/week?api_key=15b2f92d30addab5270faf0311e376d3`

    const data=await fetchMyMovies(url)
    let trendBox=document.getElementById('trending')
    if(data.results.length>0)
    {
        showResults(data.results,trendBox)
       /*here we are calling the showResults by passing theDiv, since while we are getting the images from the results array of objects, it will be fine if we had only one div, but since we got more than 1, we have to specify each div at the place of appending the image as child. so, to avoid it, we are passing the created respective div from each function to make it easy */
    }


}


const upcomingMovies=async ()=>
    {
        const url=`https://api.themoviedb.org/3/movie/upcoming?api_key=15b2f92d30addab5270faf0311e376d3&language=en-US&page=1`
    
        const data=await fetchMyMovies(url)
        let upcomingBox=document.getElementById('upcoming')
        if(data.results.length>0)
        {
            showResults(data.results,upcomingBox)
            console.log(showResults(data.results,upcomingBox))
           /*here we are calling the showResults by passing theDiv, since while we are getting the images from the results array of objects, it will be fine if we had only one div, but since we got more than 1, we have to specify each div at the place of appending the image as child. so, to avoid it, we are passing the created respective div from each function to make it easy */
        }
    
    
    }



const topRated=async ()=>
    {
        const url=`https://api.themoviedb.org/3/movie/top_rated?api_key=15b2f92d30addab5270faf0311e376d3&language=en-US&page=1`
    
        const data=await fetchMyMovies(url)
        let top_ratedBox=document.getElementById('top_rated')
        if(data.results.length>0)
        {
            showResults(data.results,top_ratedBox)
            /*here we are calling the showResults by passing theDiv, since while we are getting the images from the results array of objects, it will be fine if we had only one div, but since we got more than 1, we have to specify each div at the place of appending the image as child. so, to avoid it, we are passing the created respective div from each function to make it easy */
        }
    
    
    }


    
const popular=async ()=>
    {
        const url=`https://api.themoviedb.org/3/movie/popular?api_key=15b2f92d30addab5270faf0311e376d3&language=en-US&page=1`
    
        const data=await fetchMyMovies(url)
        let popularBox=document.getElementById('popular')
        if(data.results.length>0)
        {
            showResults(data.results,popularBox)
            /*here we are calling the showResults by passing theDiv, since while we are getting the images from the results array of objects, it will be fine if we had only one div, but since we got more than 1, we have to specify each div at the place of appending the image as child. so, to avoid it, we are passing the created respective div from each function to make it easy */
        }
    
    
    }


const showResults=(movies,theDiv)=>
{
    movies.forEach((movie)=>
    {
    const posterPath=document.createElement('img')
    posterPath.src=`https://image.tmdb.org/t/p/w500${movie.poster_path}`
    theDiv.appendChild(posterPath)

    })


    
}





window.onload=()=>
{
    trendingNow()
    topRated()
    popular()
    upcomingMovies()
}


