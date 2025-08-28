import React from "react";
import { useEffect,useState } from "react";
import NewsItem from "./NewsItem";
import Spinner from "./Spinner";
import InfiniteScroll  from 'react-infinite-scroll-component';
const News =({
  country = "us",
  pageSize = 8,
  category = "general",
  setProgress
})=> {


const [articles, setArticles] = useState([])
const [loading, setLoading] = useState(true)
const [page, setPage] = useState(1)
const [totalResults, setTotalResults] = useState(0)

let apiKey = process.env.REACT_APP_NEWS_API_KEY;
// Remove quotes if present (in case .env has them)
if (apiKey && apiKey.startsWith('"') && apiKey.endsWith('"')) {
  apiKey = apiKey.slice(1, -1);
}



  const capitaliseFirst =(string)=>{
    return string.charAt(0).toUpperCase() + string.slice(1);
  }


  const updateNews= async()=> {
  setProgress(10)
  if (!apiKey) {
    setArticles([]);
    setTotalResults(0);
    setLoading(false);
    alert('API key is missing. Please check your .env file.');
    return;
  }
  let url = `https://newsapi.org/v2/top-headlines?country=${country}&category=${category}&apiKey=${apiKey}&page=${page}&pageSize=${pageSize}`;
  setLoading(true)
  let data = await fetch(url);

  setProgress(30)

  let parsedData = await data.json();

  setProgress(70)

  setArticles(Array.isArray(parsedData.articles) ? parsedData.articles : [])
  setTotalResults(parsedData.totalResults || 0)
  setLoading(false)

  if (parsedData.status === 'error') {
    alert(parsedData.message || 'Failed to fetch news.');
  }

  setProgress(100)
  }

  useEffect(() => {
    document.title = `${capitaliseFirst(category)}-NewsMonkey`;
    updateNews();
  }, [])
  


 const handleNextClick = async () => {
    setPage(page+1)
    updateNews();
  };


  const handlePrevClick = async () => {
    setPage(page-1)
    this.updateNews();
  };

  const fetchMoreData= async()=>{
  if (!apiKey) {
    setLoading(false);
    alert('API key is missing. Please check your .env file.');
    return;
  }
  let url = `https://newsapi.org/v2/top-headlines?country=${country}&category=${category}&apiKey=${apiKey}&page=${page+1}&pageSize=${pageSize}`;
  setPage(page+1)
  setLoading(true)
  let data = await fetch(url);
  let parsedData = await data.json();
  console.log(parsedData);

  setArticles(articles.concat(Array.isArray(parsedData.articles) ? parsedData.articles : []))
  setTotalResults(parsedData.totalResults || 0)
  if (parsedData.status === 'error') {
    alert(parsedData.message || 'Failed to fetch news.');
  }
  }
    return (
      <>
        <h1 className="text-center" style={{ margin: "30px 0px" , marginTop: "95px"}}>
          NewsMonkey-TopNews
        </h1>
        {/* {this.state.loading && <Spinner />} */}
          <InfiniteScroll
          dataLength={articles.length}
          next={fetchMoreData}
          hasMore={articles.length != totalResults}
          loader={<Spinner/>}
        >
            <div className="container">
            <div className="row">
            {articles.map((element) => {
            return (
                <div className="col-md-4" key={element.url}>
                <NewsItem
                    title={element.title ? element.title.slice(0, 45) : ""}
                    description={element.description ? element.description.slice(0, 88) : ""}
                    imageUrl={element.urlToImage}
                    newsUrl={element.url}
                    author={!element.author ? "Unknown" : element.author}
                    date={element.publishedAt}
                    source={element.source.name}
                />
                </div>
            );
            })}
            </div>  
        </div>
        </InfiniteScroll>
            
      </>
    );
  }





export default News;
