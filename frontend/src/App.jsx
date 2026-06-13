import { useState } from "react";

function App() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [result, setResult] = useState("");

  const getQuestion = async () => {
    const response = await fetch("http://localhost:8000/question");
    const data = await response.json();
    setQuestion(data.question);
  };

  const submitAnswer = async () => {
    alert("Submit button clicked");

    try {
      const response = await fetch(
        "http://localhost:8000/evaluate",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            answer: answer,
          }),
        }
      );

      alert("Backend responded");

      const data = await response.json();

      alert(JSON.stringify(data));

      setResult(
        `Score: ${data.score}/10 | Feedback: ${data.feedback}`
      );
    } catch (error) {
      alert("ERROR: " + error);
      console.log(error);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>PlacementGPT</h1>

      <button onClick={getQuestion}>
        Start Interview
      </button>

      <h2>{question}</h2>

      <textarea
        rows="6"
        cols="60"
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
        placeholder="Type your answer here..."
      />

      <br /><br />

      <button onClick={submitAnswer}>
        Submit Answer
      </button>

      <h3>{result}</h3>
    </div>
  );
}

export default App;