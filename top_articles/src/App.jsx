import { useState } from 'react'
import {
  QueryClient,
  QueryClientProvider,
  useQuery,
} from '@tanstack/react-query';
import './App.css'

const queryClient = new QueryClient();

const TopArticles = () => {

  const {isLoading, error, data} = useQuery({
    queryKey:["Articles"],
    queryFn: async () => {

      const ids = await fetch(`https://hacker-news.firebaseio.com/v0/beststories.json?print=pretty`).then(res => res.json());

      const articles = await Promise.all(
        ids.slice(0,10).map(id => fetch(`https://hacker-news.firebaseio.com/v0/item/${id}.json?print=pretty`).then(res => res.json()))
      );

      return articles;
    }
  })
  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error loading articles</p>;
  console.log(data);
  

  return (
    <div className='container'>
      <ul>
        {data.map(dt => <li key={dt.id} className='data'>
          <h2><a href={dt.url}>{dt.title}</a></h2>
          <p>{dt.score} by {dt.by}</p>
        </li>)}
      </ul>
    </div>
  )
}

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <QueryClientProvider client={queryClient}>
      <h1>Top Articles</h1>
      <TopArticles/>
    </QueryClientProvider>
    </>
  )
}

export default App
