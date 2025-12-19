import React, {useState, useEffect} from 'react';

function FetchApi() {

    const [data, setData] = useState([]);

    const [isLoading, setLoading] = useState(true);

    useEffect(() => {

        fetch('https://jsonplaceholder.typicode.com/posts').then(response => response.json()
    .then(data => {
        setData(data.slice(0, 5)); // first 5 records
        setLoading(false);
    })
.catch(error => {
    console.log("Error:", error);    
    setLoading(false);
}))

    }, [])

    if (isLoading){
       return <p> Loading... </p>;
    }

    return (
        <>
        <h1> Fetching Data </h1>
            <ul>
                {data.map(post =>(
                    <li key={post.id}> {post.title} </li>
                ))}
            </ul>
        </>
    )

}