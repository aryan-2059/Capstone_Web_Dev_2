import React, {useEffect, useState} from 'react';

const QuoteWidget = () => {

    let api = 'https://dummyjson.com/quotes/random';

    const [quoteData, setQuoteData] = useState({});

    async function fetchQuote(){
        try{
            let res = await fetch(api);
            let data = await res.json();
            setQuoteData(data);
        }
        catch(err){
            console.log(err);
        }
    }
    useEffect(()=>{
        fetchQuote()
    },[])

    return(
        <div>
            <h1>Daily Motivation</h1>
            <p>{quoteData.quote}</p>
            <p>~ {quoteData.author}</p>
        </div>
    )
}

export default QuoteWidget;