import { useState } from "react";

const Tweets = () => {

    const [tweet, setTweet] = useState("");
  const limitTweet = 140;
  const redLine = 10;
  const missing = limitTweet - tweet.length;
  const emptyText = tweet.trim() === "";
  const almostLimit = missing <= redLine;

  const disabledButton = missing === limitTweet || emptyText;
  
  return (
    <div style={{maxWidth: "500px", padding: 12}}>
      <textarea 
      value={tweet}
      onChange={(e => setTweet(e.target.value))}
      placeholder='enter to up 140 letters'
      maxLength={limitTweet}
      style={{width: "100%", border: almostLimit ? "1px solid red" : "1px solid black" }}
      />
      <p style={{ color: almostLimit ? "red" : "black"}}>
        {missing === 0 ? 'Limit reached' : `only missing ${missing} characters`}
      </p>

      <button
        type='button'
        disabled = {disabledButton}
        style= {{
          background: disabledButton ? "red" : "blue",
          padding: 12,
          color: "#fff",
        }}
      >
        Publish
      </button>
    </div>
  )

}

export default Tweets;